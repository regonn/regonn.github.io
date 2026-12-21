import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** 記事のURL（ファイルの場所から決まる） */
export const postUrl = (post: Post) => `/${post.id}/`;

/** Hugo の urlize に合わせたタグのURL用の名前 */
export const tagSlug = (tag: string) => tag.toLowerCase().replace(/\s+/g, '-');

/** 公開する全記事（一覧に出さないものも含む）。新しい順 */
export async function getAllPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', (p) => !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** 一覧・フィード・サイトマップに出す記事 */
export async function getListedPosts(): Promise<Post[]> {
  return (await getAllPosts()).filter((p) => !p.data.unlisted);
}

export function excerpt(post: Post, length = 120): string {
  if (post.data.description) return post.data.description;
  const text = (post.body ?? '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > length ? text.slice(0, length) + '…' : text;
}

export const formatDate = (d: Date) =>
  `${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月${d.getUTCDate()}日`;

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

export function paginate<T>(items: T[], size: number): T[][] {
  const pages: T[][] = [];
  for (let i = 0; i < items.length; i += size) pages.push(items.slice(i, i + size));
  return pages.length ? pages : [[]];
}
