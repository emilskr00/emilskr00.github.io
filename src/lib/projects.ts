import { getCollection } from 'astro:content';

/** Published projects, newest first. Drafts are visible while running `npm run dev` only. */
export async function getPublishedProjects() {
  const all = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => {
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    return b.data.date.valueOf() - a.data.date.valueOf();
  });
}

export const formatMonth = (date: Date) =>
  date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
