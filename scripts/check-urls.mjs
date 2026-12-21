// 旧サイトのURLが新しいビルド(dist/)にすべてあるかを調べる。
// usage: node scripts/check-urls.mjs <旧サイトのフォルダ>
import fs from 'node:fs';
import path from 'node:path';

const old = process.argv[2];
const dist = path.resolve('dist');
if (!old) { console.error('usage: node scripts/check-urls.mjs <old-site-dir>'); process.exit(2); }

function walk(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name === '.git') return [];
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p, base) : [path.relative(base, p)];
  });
}

const missing = [];
let count = 0;
for (const rel of walk(old)) {
  if (!/\.(html|xml|txt|ico|png|jpe?g|gif|svg|webp|mp3|pdf)$/i.test(rel)) continue;
  if (rel === 'CNAME') continue;
  count++;
  if (!fs.existsSync(path.join(dist, rel))) missing.push('/' + rel.split(path.sep).join('/'));
}
console.log(`checked ${count} files from the old site; missing ${missing.length}`);
for (const m of missing) console.log('  ' + m);
process.exit(missing.length ? 1 : 0);
