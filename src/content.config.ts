import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    size: z.enum(['large', 'small']),
    drawing: z.string(),
    link: z.object({ href: z.string(), label: z.string() }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
