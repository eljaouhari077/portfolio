import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    // The product's own website, linked under the summary.
    website: z.url().optional(),
    // The small resume editor, after the parts.
    demo: z.boolean().default(false),
    parts: z.array(
      z.object({
        title: z.string(),
        text: z.string(),
        drawing: z.string(),
      }),
    ),
    draft: z.boolean().default(false),
  }),
});

// Matched to its part by file name, which is the part's drawing name.
const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z
    .object({
      steps: z.array(z.object({ title: z.string(), text: z.string() })),
      // Without it, the story only explains: nothing in it can fail.
      break: z
        .object({
          button: z.string(),
          hint: z.string(),
          path: z.array(z.object({ at: z.string(), fails: z.boolean().default(false), say: z.string().optional() })),
        })
        .optional(),
      hard: z.object({
        text: z.string(),
        compare: z
          .object({
            failLabel: z.string(),
            orders: z.array(z.object({ label: z.string(), steps: z.array(z.string()), failsAt: z.string(), result: z.string() })),
          })
          .optional(),
      }),
      notes: z.array(z.object({ title: z.string(), text: z.string() })),
    })
    .refine(({ steps, break: scenario }) => !scenario || scenario.path.every((stop) => steps.some((step) => step.title === stop.at)), {
      message: 'Every "at" in break.path must be the title of a step',
    })
    .refine(({ hard }) => !hard.compare || hard.compare.orders.every((order) => order.steps.includes(order.failsAt)), {
      message: 'Every "failsAt" must be one of the steps in its order',
    }),
});

export const collections = { projects, stories };
