import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    // One drawing for the whole project. Without it, each part brings its own.
    drawing: z.string().optional(),
    parts: z.array(
      z.object({
        title: z.string(),
        text: z.string(),
        mine: z.string().optional(),
        drawing: z.string().optional(),
      }),
    ),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
