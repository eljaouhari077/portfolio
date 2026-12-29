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
        drawing: z.string().optional(),
      }),
    ),
    draft: z.boolean().default(false),
  }),
});

// The page behind one part of a project. Its file name is the part's drawing name.
const parts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/parts' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      intro: z.array(z.string()),
      steps: z.array(z.object({ title: z.string(), text: z.string() })),
      break: z.object({
        button: z.string(),
        hint: z.string(),
        path: z.array(z.object({ at: z.string(), fails: z.boolean().default(false), say: z.string().optional() })),
      }),
      hard: z.object({
        text: z.string(),
        failLabel: z.string(),
        orders: z.array(z.object({ label: z.string(), steps: z.array(z.string()), failsAt: z.string(), result: z.string() })),
      }),
      notes: z.array(z.object({ title: z.string(), text: z.string() })),
    })
    .refine(({ steps, break: { path } }) => path.every((stop) => steps.some((step) => step.title === stop.at)), {
      message: 'Every "at" in break.path must be the title of a step',
    })
    .refine(({ hard }) => hard.orders.every((order) => order.steps.includes(order.failsAt)), {
      message: 'Every "failsAt" must be one of the steps in its order',
    }),
});

export const collections = { projects, parts };
