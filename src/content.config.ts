import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts: every Markdown file in src/content/blog/ becomes a post at
 * /blog/<file-name>/. See README.md for the frontmatter fields.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Set to true to keep a post out of the build while you work on it. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
