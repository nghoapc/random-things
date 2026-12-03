import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // "tech" = Kỹ thuật, "random" = Linh tinh
    category: z.enum(['tech', 'random']),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Link to the original post (used for posts imported from Blogspot)
    originalUrl: z.string().url().optional(),
  }),
});

export const collections = { posts };
