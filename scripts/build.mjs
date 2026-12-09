import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { renderProjects } from './content.mjs';

const root = new URL('../', import.meta.url);
const data = JSON.parse(await readFile(new URL('data/projects.json', root), 'utf8'));
await rm(new URL('dist/', root), {recursive:true, force:true});
await mkdir(new URL('dist/', root));
await cp(new URL('site/', root), new URL('dist/', root), {recursive:true});
const template = await readFile(new URL('site/index.html', root), 'utf8');
const html = template.replace('<!-- PROJECTS -->', renderProjects(data.projects)).replaceAll('<!-- PROJECT_COUNT -->', String(data.projects.length));
await writeFile(new URL('dist/index.html', root), html);
console.log(`Built ${data.projects.length} projects into dist/`);
