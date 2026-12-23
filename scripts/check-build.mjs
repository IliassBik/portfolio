import { readdir, readFile, stat } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';

const dist = resolve('dist');
import config from '../astro.config.mjs';
const prefix = (config.base || '/').replace(/\/$/, '') + '/';
const files = (await readdir(dist, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name.endsWith('.html'))
  .map(entry => join(entry.parentPath, entry.name));
for (const path of ['index.html','projects/index.html','projects/immoscope-france/index.html','experience/index.html','contact/index.html']) await stat(join(dist,path));
let links = 0;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) throw Error(`Expected one h1: ${file}`);
  for (const match of html.matchAll(/(?:href|src)="([^"#?]*)"/g)) {
    if (!match[1].startsWith(prefix)) continue;
    const target = resolve(dist, match[1].slice(prefix.length));
    if (target !== dist && !target.startsWith(dist + sep)) throw Error(`Link outside dist: ${match[1]}`);
    const info = await stat(target);
    if (info.isDirectory()) await stat(join(target, 'index.html'));
    links++;
  }
  console.log(`OK: ${file.slice(dist.length)}`);
}
console.log(`Verified ${files.length} pages and ${links} internal links/assets.`);
