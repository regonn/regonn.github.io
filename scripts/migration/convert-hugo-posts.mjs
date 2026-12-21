// 一度きりの移行用スクリプト（記録として残す）。実行には cheerio, turndown, turndown-plugin-gfm が必要。
// Convert Hugo AMP HTML posts to Markdown with front matter.
// usage: node convert.mjs <siteRoot> <outDir> <stubmap.txt> <postdirs.txt>
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

const [root, outDir, stubFile, dirsFile] = process.argv.slice(2);
const SITE = 'https://blog.regonn.tokyo';

// alias map: target path -> [legacy paths]
const aliases = {};
for (const line of fs.readFileSync(stubFile, 'utf8').split('\n')) {
  const m = line.match(/^(?:\.\/)?(\S+) -> (\S+)$/);
  if (!m) continue;
  let from = '/' + m[1].replace(/index\.html$/, '');
  const to = m[2];
  (aliases[to] ||= []).push(from);
}

const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-', emDelimiter: '*' });
td.use(gfm);
td.addRule('fencedHighlight', {
  filter: (node) => node.nodeName === 'PRE',
  replacement: (_c, node) => {
    const code = node.querySelector ? node.querySelector('code') : null;
    let lang = '';
    const cls = code && code.getAttribute('class');
    if (cls) { const m = cls.match(/language-([\w+#-]+)/); if (m) lang = m[1]; }
    let text = (code || node).textContent.replace(/\n$/, '');
    const fence = text.includes('```') ? '~~~~' : '```';
    return `\n\n${fence}${lang}\n${text}\n${fence}\n\n`;
  },
});
td.keep(['iframe']);

function yamlStr(s) { return JSON.stringify(s ?? ''); }

function localize(url) {
  if (!url) return url;
  return url.replace(/^https?:\/\/blog\.regonn\.tokyo(?=\/)/, '');
}

function convertBody($, $body, meta) {
  $body.find('amp-ad').remove();
  const $eye = $body.children('amp-img.mb4').first();
  if ($eye.length) { meta.eyecatch = localize($eye.attr('src')); $eye.remove(); }
  const $yt = $body.children('amp-youtube').first();
  if ($yt.length) { meta.youtube = $yt.attr('data-videoid'); $yt.remove(); }
  $body.find('amp-img, amp-anim').each((_, el) => {
    const $el = $(el);
    const img = $('<img>');
    img.attr('src', localize($el.attr('src')));
    img.attr('alt', $el.attr('alt') || '');
    $el.replaceWith(img);
  });
  $body.find('amp-youtube').each((_, el) => {
    const id = $(el).attr('data-videoid');
    $(el).replaceWith(`<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube video" width="560" height="315" loading="lazy" allowfullscreen></iframe>`);
  });
  $body.find('amp-gist').each((_, el) => {
    const id = $(el).attr('data-gistid');
    $(el).replaceWith(`<a href="https://gist.github.com/${id}">GitHub Gist: ${id}</a>`);
  });
  $body.find('amp-twitter').each((_, el) => {
    const id = $(el).attr('data-tweetid');
    $(el).replaceWith(`<a href="https://twitter.com/i/web/status/${id}">ツイートを見る (${id})</a>`);
  });
  $body.find('a[href]').each((_, el) => { $(el).attr('href', fixLink(localize($(el).attr('href')))); });
  $body.find('img[src]').each((_, el) => { $(el).attr('src', localize($(el).attr('src'))); });
  // drop heading ids (Astro generates its own)
  let md = td.turndown($body.html());
  md = md.replace(/\n{3,}/g, '\n\n').trim() + '\n';
  return md;
}

// map old-style /x/YYYY/MM/DD/slug.html links to current permalinks
const byKey = {};
function fixLink(href) {
  if (!href) return href;
  for (const [to, froms] of Object.entries(aliases)) if (froms.includes(href)) return to;
  const m = href.match(/^\/[\w-]+\/(\d{4})\/(\d{2})\/(\d{2})\/([\w-]+)\.html$/);
  if (m) { const k = `${m[1]}-${m[2]}-${m[3]}-${m[4]}`; if (byKey[k]) { extraAliases.push([byKey[k], href]); return byKey[k]; } else console.error('unresolved link', href); }
  return href;
}
const extraAliases = [];

function readLd($) {
  let ld = {};
  $('script[type="application/ld+json"]').each((_, el) => {
    try { const j = JSON.parse($(el).html()); if (j.headline) ld = j; } catch {}
  });
  return ld;
}

const report = [];
const dirs = fs.readFileSync(dirsFile, 'utf8').split('\n').filter(Boolean).map((d) => d.replace(/^\.\//, ''));
for (const d of dirs) byKey[d.split('/')[1]] = '/' + d + '/';
const outputs = [];
for (const dir of dirs) {
  const file = path.join(root, dir, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  if (html.includes('http-equiv="refresh"')) continue;
  const $ = cheerio.load(html, { decodeEntities: false });
  const ld = readLd($);
  const $art = $('article.single-article');
  const title = $art.find('header h1').first().text().trim();
  const category = $art.find('header a[href^="/categories/"]').first().attr('href').replace('/categories/', '');
  const tags = $art.find('header a[href^="/tags/"]').map((_, a) => $(a).text().trim()).get();
  const description = $('meta[name="description"]').attr('content') || '';
  const date = ld.datePublished;
  const lastmod = ld.dateModified;
  const meta = {};
  const $body = $art.children('div.px3').first();
  const body = convertBody($, $body, meta);
  let image = meta.eyecatch || (ld.image ? localize(ld.image.replace(/\\\//g, '/')) : '');
  if (/eyecatches\/avatar\.png$/.test(image)) image = '';
  const permalink = '/' + dir + '/';
  const [cat, slug] = dir.split('/');
  outputs.push({ dir, permalink, title, date, lastmod, category, tags, description, image, youtube: meta.youtube, body });
  report.push(`${permalink}\t${date}\t${category}\t${tags.length}\t${body.length}`);
}
for (const o of outputs) {
  const { dir, permalink, title, date, lastmod, category, tags, description, image, youtube, body } = o;
  const [cat, slug] = dir.split("/");
  const al = [...(aliases[permalink] || []), ...extraAliases.filter(([t]) => t === permalink).map(([, f]) => f)].filter((v, i, a) => a.indexOf(v) === i);
  const fm = ['---',
    `title: ${yamlStr(title)}`,
    `date: ${date || dir.split("/")[1].slice(0, 10)}`,
    ...(lastmod && lastmod !== date ? [`lastmod: ${lastmod}`] : []),
    `category: ${yamlStr(category)}`,
    `tags: [${tags.map(yamlStr).join(', ')}]`,
    `description: ${yamlStr(description)}`,
    ...(image ? [`image: ${yamlStr(image)}`] : []),
    ...(youtube ? [`youtube: ${yamlStr(youtube)}`] : []),
    ...(al.length ? ['aliases:', ...al.map((a) => `  - ${yamlStr(a)}`)] : []),
    '---', ''].join('\n');
  const out = path.join(outDir, cat, slug + '.md');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, fm + '\n' + body);
}
fs.writeFileSync(path.join(outDir, '..', 'convert-report.tsv'), report.join('\n') + '\n');
console.log('converted', report.length);
