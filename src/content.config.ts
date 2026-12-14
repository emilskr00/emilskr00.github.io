import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every .md file in src/content/projects becomes a project page.
// Files starting with "_" (like _TEMPLATE.md) are ignored.
const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      role: z.string().optional(),
      context: z.string().optional(), // e.g. "Robotics seminar, University of Siegen"
      team: z.string().optional(),
      duration: z.string().optional(),
      repo: z.string().url().optional(), // link to the code on GitHub
      methods: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      status: z.enum(['completed', 'in-progress']).default('completed'),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
