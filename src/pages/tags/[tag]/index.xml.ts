import type { APIContext } from 'astro';
import { tagsMap } from '../../../lib/taxonomy';
import { getAllPosts, tagSlug } from '../../../lib/posts';
import { feed } from '../../../lib/feed';
import { SITE } from '../../../lib/site';

// 旧サイトにだけあったタグのフィード（タグのページは /tags/ へ移している）
const LEGACY_TAG_FEEDS = ['jupyter-notebook', 'ギルド', '働き方'];

export async function getStaticPaths() {
  const tags = await tagsMap();
  const all = await getAllPosts();
  const legacy = LEGACY_TAG_FEEDS.filter((t) => !tags.has(t)).map((tag) => ({
    params: { tag },
    props: { name: tag, posts: all.filter((p) => p.data.tags.some((x) => tagSlug(x) === tag)) },
  }));
  return [...[...tags].map(([tag, t]) => ({ params: { tag }, props: { name: t.name, posts: t.posts } })), ...legacy];
}
export const GET = (ctx: APIContext) => feed(`${(ctx.props as any).name} | ${SITE.title}`, (ctx.props as any).posts);
