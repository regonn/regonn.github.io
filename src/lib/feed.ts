import rss from '@astrojs/rss';
import { SITE } from './site';
import { postUrl, excerpt, type Post } from './posts';

export function feed(title: string, posts: Post[]) {
  return rss({
    title,
    description: SITE.description,
    site: SITE.url,
    items: posts.slice(0, 30).map((p) => ({
      title: p.data.title,
      link: postUrl(p),
      pubDate: p.data.date,
      description: excerpt(p),
      categories: [p.data.category, ...p.data.tags],
    })),
    customData: '<language>ja</language>',
  });
}
