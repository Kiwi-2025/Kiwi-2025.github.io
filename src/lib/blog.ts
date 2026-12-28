import { getCollection } from "astro:content";

export type BlogPost = Awaited<ReturnType<typeof getAllPosts>>[number];
export type ProjectPost = Awaited<ReturnType<typeof getAllProjects>>[number];
export type ContentPost = BlogPost | ProjectPost;

// Anything with tags and a date, so navigation and related-post helpers work
// on blog posts, project notes, or a mixture of both.
export type TaggedEntry = {
  id: string;
  data: { tags: string[]; date: Date };
};

// post.id is the path relative to the collection base (e.g. "optics/FourierOptics1").
// Only the final segment becomes the URL slug so that moving a file into a
// topic subdirectory does not change its public URL.
export function slugFromId(id: string) {
  const noExt = id.replace(/\.md$/i, "").replace(/\/index$/i, "");
  return noExt.split("/").pop()!;
}

// Collection names match the URL segment for that collection ("blog" -> /blog/,
// "projects" -> /projects/), so mixed listings can link each entry correctly.
export function routeRoot(entry: { collection: string }) {
  return `/${entry.collection}`;
}

export function entryUrl(entry: { collection: string; id: string }) {
  return `${routeRoot(entry)}/${slugFromId(entry.id)}/`;
}

export function routePart(value: string) {
  return encodeURIComponent(value);
}

export function routeLabel(value: string | undefined) {
  const label = value ?? "";
  try {
    return decodeURIComponent(label);
  } catch {
    return label;
  }
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}

export function readingMinutes(body: string) {
  const latinWords = body.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g)?.length ?? 0;
  const cjkCharacters = body.match(/[㐀-鿿]/g)?.length ?? 0;
  return Math.max(1, Math.ceil(latinWords / 220 + cjkCharacters / 400));
}

export async function getAllPosts() {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getAllProjects() {
  const projects = await getCollection("projects", ({ data }) => !data.draft);
  return projects.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Blog posts and project notes together, newest first. Used by the tag pages,
// the search index and the RSS feed, which cover the whole site.
export async function getAllEntries() {
  const [posts, projects] = await Promise.all([getAllPosts(), getAllProjects()]);
  return [...posts, ...projects].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function getTags(entries: TaggedEntry[]) {
  return countTerms(entries.flatMap((entry) => entry.data.tags));
}

export function getPostNavigation<T extends { id: string }>(entries: T[], entry: T) {
  const index = entries.findIndex((candidate) => candidate.id === entry.id);
  return {
    newer: index > 0 ? entries[index - 1] : undefined,
    older: index >= 0 && index < entries.length - 1 ? entries[index + 1] : undefined
  };
}

export function getRelatedPosts<T extends TaggedEntry>(entries: T[], entry: T, limit = 3) {
  const tags = new Set(entry.data.tags);

  return entries
    .filter((candidate) => candidate.id !== entry.id)
    .map((candidate) => ({
      entry: candidate,
      score: candidate.data.tags.filter((tag) => tags.has(tag)).length
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.entry.data.date.valueOf() - a.entry.data.date.valueOf())
    .slice(0, limit)
    .map(({ entry: relatedEntry }) => relatedEntry);
}

function countTerms(terms: string[]) {
  const counts = new Map<string, number>();
  for (const term of terms) counts.set(term, (counts.get(term) ?? 0) + 1);
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
}
