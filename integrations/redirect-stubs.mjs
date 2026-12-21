// 旧URLから新URLへ移すための小さなHTMLを、ビルドの最後に書き出す。
// 記事の front matter の aliases と src/redirects.json が元になる。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://blog.regonn.tokyo';

function stub(to) {
  const url = SITE + to;
  return `<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>${url}</title><link rel="canonical" href="${url}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${url}"></head><body><a href="${url}">${url}</a></body></html>\n`;
}

function frontMatterAliases(file) {
  const text = fs.readFileSync(file, 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) return [];
  const block = fm[1].match(/^aliases:\n((?:\s+- .*\n?)+)/m);
  if (!block) return [];
  return block[1].split('\n').map((l) => l.trim()).filter(Boolean).map((l) => JSON.parse(l.replace(/^- /, '')));
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.md') ? [path.join(dir, e.name)] : [],
  );
}

export default function redirectStubs() {
  return {
    name: 'redirect-stubs',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const root = process.cwd();
        const map = new Map(Object.entries(JSON.parse(fs.readFileSync(path.join(root, 'src/redirects.json'), 'utf8'))));
        const postsDir = path.join(root, 'src/content/posts');
        for (const file of walk(postsDir)) {
          const id = path.relative(postsDir, file).replace(/\.md$/, '').split(path.sep).join('/');
          for (const from of frontMatterAliases(file)) map.set(from, `/${id}/`);
        }
        let n = 0;
        for (const [from, to] of map) {
          const rel = decodeURIComponent(from).replace(/^\//, '');
          const target = path.join(out, rel.endsWith('/') ? rel + 'index.html' : rel);
          if (fs.existsSync(target)) {
            logger.warn(`skip ${from}: a real page already exists there`);
            continue;
          }
          fs.mkdirSync(path.dirname(target), { recursive: true });
          fs.writeFileSync(target, stub(to));
          n++;
        }
        logger.info(`wrote ${n} redirect pages`);
      },
    },
  };
}
