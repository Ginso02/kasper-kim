import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(root, 'dist');
if (dist !== path.join(root, 'dist') || !dist.startsWith(root + path.sep)) {
  throw new Error('Unsafe output path');
}
if (existsSync(dist)) rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);

for (const entry of readdirSync(root, { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith('.html')) cpSync(path.join(root, entry.name), path.join(dist, entry.name));
}
for (const directory of ['css', 'js', 'img', 'vendor']) {
  cpSync(path.join(root, directory), path.join(dist, directory), { recursive: true });
}
writeFileSync(path.join(dist, '.nojekyll'), '');
console.log(`Built static site in ${dist}`);
