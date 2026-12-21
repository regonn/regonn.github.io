import { SITE } from './site';
import { paginate, type Post } from './posts';

/** base（例: "/posts/"）の一覧をページに分け、各ページの記事と前後リンクを返す */
export function pagesFor(base: string, posts: Post[]) {
  const chunks = paginate(posts, SITE.pageSize);
  const url = (i: number) => (i === 0 ? base : `${base}page/${i + 1}/`);
  return chunks.map((items, i) => ({
    n: i + 1,
    items,
    prev: i > 0 ? url(i - 1) : undefined,
    next: i < chunks.length - 1 ? url(i + 1) : undefined,
  }));
}
