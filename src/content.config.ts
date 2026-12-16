// A "content collection" is a folder of Markdown files that Astro loads and type-checks.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  // Load every .md file in src/content/blog. Each file name becomes the post's URL.
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  // The schema lists the fields each post must have at the top of its file (its "frontmatter").
  // If a post is missing a field, the build fails with a clear error instead of shipping a broken page.
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    // One sentence shown on the project card on the home page.
    summary: z.string(),
    // What you personally did. Optional, so it can be left out until you've written it.
    role: z.string().optional(),
    tags: z.array(z.string()),
    // Projects are sorted by this number, lowest first.
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects };
