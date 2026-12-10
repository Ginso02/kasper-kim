import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'dist');
if (!existsSync(path.join(root, 'index.html'))) throw new Error('Missing index.html at artifact root');
const missing = [];
let pages = 0;
function checkReference(source, ref) {
  const target = ref.split(/[?#]/)[0];
  if (!target || /^(https?:|mailto:|data:)/.test(target)) return;
  const file = path.resolve(path.dirname(source), decodeURIComponent(target));
  if (!file.startsWith(root + path.sep) || !existsSync(file)) missing.push(`${path.relative(root, source)}: ${ref}`);
}
for (const entry of readdirSync(root, { withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
  pages++;
  const html = readFileSync(path.join(root, entry.name), 'utf8');
  for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    checkReference(path.join(root, entry.name), ref);
  }
}
function checkCss(directory) {
  if (!existsSync(directory)) return;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) checkCss(file);
    else if (entry.name.endsWith('.css')) {
      const css = readFileSync(file, 'utf8');
      for (const [, , ref] of css.matchAll(/url\(\s*(["']?)([^"')]+)\1\s*\)/g)) checkReference(file, ref);
    }
  }
}
checkCss(path.join(root, 'css'));
checkCss(path.join(root, 'vendor'));
if (missing.length) throw new Error(`Missing assets or routes:\n${missing.join('\n')}`);
console.log(`Validated ${pages} HTML pages and CSS assets.`);
