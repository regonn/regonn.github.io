import { getListedPosts, postUrl, isoDate } from '../lib/posts';
import { categoriesMap, tagsMap } from '../lib/taxonomy';
import { absUrl } from '../lib/site';

export async function GET() {
  const posts = await getListedPosts();
  const urls: { loc: string; lastmod?: string }[] = [
    { loc: '/', lastmod: posts[0] && isoDate(posts[0].data.date) },
    { loc: '/posts/' },
    { loc: '/works/' },
    { loc: '/works/openusd-jissen-nyumon/' },
    { loc: '/about/' },
    { loc: '/books/' },
    { loc: '/categories/' },
    { loc: '/tags/' },
    ...posts.map((p) => ({ loc: postUrl(p), lastmod: isoDate(p.data.lastmod ?? p.data.date) })),
    ...[...(await categoriesMap()).keys()].map((c) => ({ loc: `/categories/${c}/` })),
    ...[...(await tagsMap()).keys()].map((t) => ({ loc: `/tags/${encodeURIComponent(t)}/` })),
  ];
  const body =
    '<?xml version="1.0" encoding="utf-8" standalone="yes"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map((u) => `  <url><loc>${absUrl(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
      .join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
