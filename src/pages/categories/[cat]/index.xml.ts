import type { APIContext } from 'astro';
import { categoriesMap } from '../../../lib/taxonomy';
import { feed } from '../../../lib/feed';
import { SITE } from '../../../lib/site';

export async function getStaticPaths() {
  return [...(await categoriesMap())].map(([cat, posts]) => ({ params: { cat }, props: { posts } }));
}
export const GET = (ctx: APIContext) => feed(`${ctx.params.cat} | ${SITE.title}`, (ctx.props as any).posts);
