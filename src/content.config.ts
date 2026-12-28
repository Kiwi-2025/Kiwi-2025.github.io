import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const sharedFields = {
  title: z.string(),
  date: z.coerce.date(),
  description: z.string().optional(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false)
};

const blogSchema = z.object({
    ...sharedFields,
    series: z.string().optional(),
    milestones: z.array(z.object({
      date: z.coerce.date(),
      text: z.string()
    })).optional()
  }).superRefine((data, context) => {
    if (data.updatedDate && data.updatedDate < data.date) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["updatedDate"],
        message: "updatedDate cannot be earlier than date"
      });
    }

    for (let index = 1; index < (data.milestones?.length ?? 0); index += 1) {
      if (data.milestones![index].date < data.milestones![index - 1].date) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["milestones", index, "date"],
          message: "milestones must be stored in ascending date order"
        });
      }
    }
  });

// Project notes reuse the blog writing model (plain Markdown plus frontmatter)
// but live in their own collection so they can carry a repository link and stay
// out of the chronological blog stream.
const projectSchema = z.object({
    ...sharedFields,
    repo: z.string().url().optional()
  }).superRefine((data, context) => {
    if (data.updatedDate && data.updatedDate < data.date) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["updatedDate"],
        message: "updatedDate cannot be earlier than date"
      });
    }
  });

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: blogSchema
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: projectSchema
});

export const collections = { blog, projects };
