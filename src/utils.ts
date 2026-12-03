import { getCollection, type CollectionEntry } from 'astro:content';
import type { Category } from './consts';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(category?: Category): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => {
    if (import.meta.env.PROD && data.draft) return false;
    return category ? data.category === category : true;
  });
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postUrl(post: Post) {
  return `/posts/${post.id}/`;
}

/** Shift to Vietnam time (UTC+7) so dates show the local day. */
const vn = (date: Date) => new Date(date.getTime() + 7 * 3600 * 1000);

export function formatDate(date: Date) {
  const v = vn(date);
  const d = String(v.getUTCDate()).padStart(2, '0');
  const m = String(v.getUTCMonth() + 1).padStart(2, '0');
  return `${d}.${m}.${v.getUTCFullYear()}`;
}

export function isoDate(date: Date) {
  return vn(date).toISOString().slice(0, 10);
}

/** "Cà phê sữa đá" -> "ca-phe-sua-da" */
export function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function readingTime(body = '') {
  const words = body.replace(/<[^>]+>|[#>*_`\[\]()!-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function groupByYear(posts: Post[]) {
  const groups = new Map<number, Post[]>();
  for (const p of posts) {
    const y = vn(p.data.date).getUTCFullYear();
    if (!groups.has(y)) groups.set(y, []);
    groups.get(y)!.push(p);
  }
  return [...groups.entries()];
}

export function tagCounts(posts: Post[]) {
  const counts = new Map<string, { name: string; count: number }>();
  for (const p of posts) {
    for (const t of p.data.tags) {
      const key = slugify(t);
      const cur = counts.get(key) ?? { name: t, count: 0 };
      cur.count++;
      counts.set(key, cur);
    }
  }
  return [...counts.entries()]
    .map(([slug, v]) => ({ slug, ...v }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'vi'));
}
