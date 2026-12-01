import { getCollection, type CollectionEntry } from 'astro:content';
import { path, type Lang } from '../i18n/ui';

export type Recipe = CollectionEntry<'recipes'>;
export type Post = CollectionEntry<'blog'>;

export const recipeHref = (r: Recipe) => `${path('recipes', r.data.lang)}${r.data.slug}/`;
export const postHref = (p: Post) => `${path('blog', p.data.lang)}${p.data.slug}/`;

export async function recipesFor(lang: Lang) {
  const all = await getCollection('recipes', (r) => r.data.lang === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function postsFor(lang: Lang) {
  const all = await getCollection('blog', (p) => p.data.lang === lang && (import.meta.env.DEV || !p.data.draft));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** URL of the same recipe/post in the other language, or that section's index. */
export async function translationOf(entry: Recipe | Post, collection: 'recipes' | 'blog') {
  const other: Lang = entry.data.lang === 'tr' ? 'en' : 'tr';
  const all = (await getCollection(collection)) as (Recipe | Post)[];
  const match = all.find((e) => e.data.lang === other && e.data.key === entry.data.key);
  if (!match) return path(collection === 'recipes' ? 'recipes' : 'blog', other);
  return collection === 'recipes' ? recipeHref(match as Recipe) : postHref(match as Post);
}

export const mealLabel = {
  tr: { breakfast: 'Kahvaltı', main: 'Ana öğün', snack: 'Ara öğün', drink: 'İçecek' },
  en: { breakfast: 'Breakfast', main: 'Main meal', snack: 'Snack', drink: 'Drink' },
} as const;
