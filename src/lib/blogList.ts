import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import { defaultBlogLang, type BlogLanguage } from './blogI18n';

export type BlogPost = CollectionEntry<'blog'>;

/** Published posts for one language, newest first. */
export async function getPublishedPosts(
  lang: BlogLanguage = defaultBlogLang
): Promise<BlogPost[]> {
  return (await getCollection('blog'))
    .filter((post) => !post.data.draft && post.data.lang === lang)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Total per category, used by the filter chips (always counts all posts, not one page). */
export function getCategoryCounts(posts: BlogPost[]) {
  const counts = new Map<string, number>();
  for (const post of posts) {
    const category = post.data.category;
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }
  return counts;
}

export function filterByCategory(posts: BlogPost[], category: string) {
  return posts.filter((post) => post.data.category === category);
}
