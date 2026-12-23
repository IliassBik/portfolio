import { readdir, readFile, stat } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';

const dist = resolve('dist');
import config from '../astro.config.mjs';
const prefix = (config.base || '/').replace(/\/$/, '') + '/';
const files = (await readdir(dist, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name.endsWith('.html'))
  .map(entry => join(entry.parentPath, entry.name));
const routes = ['index.html','projects/index.html','projects/immoscope-france/index.html','experience/index.html','contact/index.html'];
for (const route of routes) for (const locale of ['', 'en/']) await stat(join(dist, locale + route));
let links = 0;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  const expectedLocale = file.startsWith(join(dist,'en') + sep) ? 'en' : 'fr';
  if (!html.includes(`<html lang="${expectedLocale}"`)) throw Error(`Invalid locale: ${file}`);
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
