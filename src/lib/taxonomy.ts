import { getListedPosts, tagSlug, type Post } from './posts';

export async function categoriesMap() {
  const map = new Map<string, Post[]>();
  for (const p of await getListedPosts()) {
    const list = map.get(p.data.category) ?? [];
    list.push(p);
    map.set(p.data.category, list);
  }
  return new Map([...map.entries()].sort((a, b) => a[0].localeCompare(b[0])));
}

export async function tagsMap() {
  const map = new Map<string, { name: string; posts: Post[] }>();
  for (const p of await getListedPosts()) {
    for (const t of p.data.tags) {
      const slug = tagSlug(t);
      const e = map.get(slug) ?? { name: t, posts: [] };
      e.posts.push(p);
      map.set(slug, e);
    }
  }
  return new Map([...map.entries()].sort((a, b) => a[0].localeCompare(b[0])));
}
