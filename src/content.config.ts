import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Posts are the Markdown/MDX files Outstatic saves in outstatic/content/posts.
 * The schema mirrors the frontmatter Outstatic writes, including the custom
 * fields defined in outstatic/content/posts/schema.json.
 *
 * The glob loader uses the frontmatter `slug` as the entry id,
 * so `post.id` is the URL slug (/blog/<slug>/).
 */
const posts = defineCollection({
  loader: glob({ base: './outstatic/content/posts', pattern: '*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    status: z.enum(['published', 'draft']),
    description: z.string().default(''),
    coverImage: z.string().optional(),
    publishedAt: z.coerce.date(),
    tags: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    author: z
      .object({
        name: z.string(),
        picture: z.string().optional(),
      })
      .optional(),
    slug: z.string().optional(),
  }),
});

export const collections = { posts };
