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

// A story that plays by itself, like a short film, and lets the visitor take over. Each one adds the words in its own pictures.
const played = z.object({
  steps: z.array(
    z.object({
      title: z.string(),
      caption: z.string(),
      // Shown only without JavaScript, where nothing can play.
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
      // How many networks are on, for {count} in a caption. {time} and {network} are filled in as well.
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

// Matched to its part by file name, which is the part's drawing name.
const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.union([app, station, ai]),
});

export const collections = { projects, stories };
