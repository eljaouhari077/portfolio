import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    website: z.url().optional(),
    facts: z.array(z.string()).optional(),
    demo: z.boolean().default(false),
    parts: z.array(
      z.object({
        title: z.string(),
        text: z.string(),
        short: z.string(),
        drawing: z.string(),
      }),
    ),
    draft: z.boolean().default(false),
  }),
});

const played = z.object({
  steps: z.array(
    z.object({
      title: z.string(),
      caption: z.string(),
      text: z.string(),
    }),
  ),
});

const app = played.extend({
  app: z.object({
    post: z.string(),
    days: z.array(z.string()).length(5),
    move: z.string().includes('{day}'),
    you: z.string(),
    teammate: z.string(),
    question: z.string(),
    answers: z.array(z.string()).length(2),
    firstDay: z.string(),
  }),
});

const station = played.extend({
  station: z
    .object({
      post: z.string(),
      networks: z.array(z.string()).length(6),
      counts: z.array(z.string()).length(6),
      down: z.string(),
      clock: z.string(),
      raise: z.string().includes('{network}'),
      sent: z.string(),
      waiting: z.string(),
    })
    .refine(({ networks, down }) => networks.includes(down), { message: '"down" must be one of the networks' }),
});

const phrases = (text: string) => text.match(/{[^}]+}/g) ?? [];

const ai = played.extend({
  ai: z.object({
    oldPosts: z.string(),
    newPost: z.string(),
    hint: z.string(),
    note: z.string(),
    ideas: z.array(
      z
        .object({ name: z.string(), old: z.array(z.string()).length(3), post: z.string().regex(/ \[[^\]]+\] {[^}]+}$/) })
        .refine(({ old, post }) => old.every((text, i) => phrases(text).length === 1 && phrases(text)[0] === phrases(post)[i]), {
          message: 'The new post must use the phrase of each old post, in the same order',
        }),
    ),
  }),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.union([app, station, ai]),
});

export const collections = { projects, stories };
