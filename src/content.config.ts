import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    descriptionEs: z.string().optional(),
    tag: z.string(),
    tagEs: z.string().optional(),
    image: z.string(),
    url: z.string().url().optional(),
    repo: z.string().url().optional(),
    tech: z.array(z.string()).optional().default([]),
    bodyEs: z.string().optional(),
    highlight: z.string().optional(),
    highlightEs: z.string().optional(),
    large: z.boolean().optional().default(false),
    colSpan: z.number().optional().default(1),
    rowSpan: z.number().optional().default(1),
    order: z.number()
  }),
});

export const collections = { projects };
