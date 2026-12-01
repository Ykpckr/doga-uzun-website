import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipes' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(['tr', 'en']),
    slug: z.string(),
    /** Same value in both languages, used to link translations. */
    key: z.string(),
    summary: z.string(),
    meal: z.enum(['breakfast', 'main', 'snack', 'drink']),
    kcal: z.number(),
    minutes: z.number(),
    servings: z.number(),
    protein: z.number(),
    carbs: z.number(),
    fat: z.number(),
    fiber: z.number(),
    /** Months the key produce is in season (0 = January). */
    months: z.array(z.number().min(0).max(11)),
    ingredients: z.array(z.string()),
    steps: z.array(z.string()),
    note: z.string().optional(),
    art: z.enum(['toast', 'bowl', 'cookie', 'smoothie', 'salad', 'pudding']),
    image: z.string().optional(),
    order: z.number().default(0),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(['tr', 'en']),
    slug: z.string(),
    key: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topic: z.string(),
    minutes: z.number(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { recipes, blog };
