// 一度きりの移行用スクリプト（記録として残す）。実行には cheerio, turndown, turndown-plugin-gfm が必要。
import fs from 'node:fs';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';
const [root, outDir] = process.argv.slice(2);
const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-' }); td.use(gfm);
const fix = { '/book/2014/09/14/every-programmer-should-know.html': '/book/2014-09-14-every-programmer-should-know/', '/book/2014/10/06/the-vision.html': '/book/2014-10-06-the-vision/', '/book/2014/10/13/zero-to-one.html': '/book/2014-10-13-zero-to-one/', '/amazon/2018/12/15/amazon.html': '/amazon/2018-12-15-amazon/' };
for (const p of ['about', 'books']) {
  const $ = cheerio.load(fs.readFileSync(`${root}/${p}/index.html`, 'utf8'), { decodeEntities: false });
  const title = $('article header h1').text().trim();
  const $b = $('article > div.px3'); $b.find('amp-ad').remove();
  $b.find('a[href]').each((_, a) => { let h = $(a).attr('href').replace(/^https?:\/\/blog\.regonn\.tokyo/, ''); $(a).attr('href', fix[h] || h); });
  const md = td.turndown($b.html()).replace(/\n{3,}/g, '\n\n').trim();
  fs.writeFileSync(`${outDir}/${p}.md`, `---\ntitle: ${JSON.stringify(title)}\n---\n\n${md}\n`);
}
