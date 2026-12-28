import { existsSync } from "node:fs";
import { readdir, readFile, stat } from "node:fs/promises";
import { extname, join, relative } from "node:path";
import matter from "gray-matter";

const root = process.cwd();
// Blog posts and project notes share one writing model, so both directories get
// the same validation. Slug uniqueness is per directory because each collection
// serves its own URL prefix (/blog/ vs /projects/).
const contentDirs = ["src/content/blog", "src/content/projects"];
const errors = [];

async function listMarkdown(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...await listMarkdown(fullPath));
    } else if (extname(entry.name).toLowerCase() === ".md") {
      files.push(fullPath);
    }
  }
  return files;
}

async function validateFile(contentDir, path, seenSlugs) {
  const relPath = relative(contentDir, path).replace(/\\/g, "/");
  const source = await readFile(path, "utf8");
  const { data, content } = matter(source);
  const slug = relPath.replace(/\.md$/i, "").replace(/\/index$/i, "").split("/").pop().toLowerCase();

  if (seenSlugs.has(slug)) {
    errors.push(`${relPath}: duplicate slug with ${seenSlugs.get(slug)}`);
  } else {
    seenSlugs.set(slug, relPath);
  }

  if (!data.title) errors.push(`${relPath}: title is required`);
  if (!data.date) errors.push(`${relPath}: date is required`);
  if (/^#\s+/m.test(content)) errors.push(`${relPath}: body headings must start at H2 because the layout supplies H1`);

  const publishedAt = data.date ? new Date(data.date) : undefined;
  const updatedAt = data.updatedDate ? new Date(data.updatedDate) : undefined;
  if (publishedAt && updatedAt && updatedAt < publishedAt) {
    errors.push(`${relPath}: updatedDate cannot be earlier than date`);
  }

  if (data.repo !== undefined) {
    try {
      new URL(data.repo);
    } catch {
      errors.push(`${relPath}: repo must be an absolute URL`);
    }
  }

  if (data.milestones) {
    if (!Array.isArray(data.milestones)) {
      errors.push(`${relPath}: milestones must be a list`);
    } else {
      let previousDate;
      for (const [index, milestone] of data.milestones.entries()) {
        const milestoneDate = milestone?.date ? new Date(milestone.date) : undefined;
        if (!milestoneDate || Number.isNaN(milestoneDate.valueOf())) {
          errors.push(`${relPath}: milestone ${index + 1} requires a valid date`);
        }
        if (!milestone?.text?.trim()) {
          errors.push(`${relPath}: milestone ${index + 1} requires text`);
        }
        if (previousDate && milestoneDate && milestoneDate < previousDate) {
          errors.push(`${relPath}: milestones must be stored in ascending date order`);
        }
        if (milestoneDate) previousDate = milestoneDate;
      }
    }
  }

  for (const match of content.matchAll(/!\[([^\]]*)\]\((\/images\/[^)\s]+)(?:\s+["'][^"']*["'])?\)/g)) {
    const [, alt, imagePath] = match;
    if (!alt.trim()) errors.push(`${relPath}: image ${imagePath} requires meaningful alt text`);

    const localPath = join(root, "public", imagePath.replace(/^\//, ""));
    if (!existsSync(localPath)) {
      errors.push(`${relPath}: image ${imagePath} does not exist`);
      continue;
    }
    if ((await stat(localPath)).size > 5 * 1024 * 1024) {
      errors.push(`${relPath}: image ${imagePath} exceeds the 5 MB upload limit`);
    }
  }
}

let total = 0;
for (const contentDir of contentDirs) {
  const absoluteDir = join(root, contentDir);
  if (!existsSync(absoluteDir)) continue;

  const seenSlugs = new Map();
  const paths = await listMarkdown(absoluteDir);
  total += paths.length;
  for (const path of paths) {
    await validateFile(absoluteDir, path, seenSlugs);
  }
}

if (errors.length) {
  console.error(`Content validation failed:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

console.log(`Validated ${total} post(s).`);
