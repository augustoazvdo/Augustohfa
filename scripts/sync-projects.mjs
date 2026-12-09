import { execFileSync } from 'node:child_process';
import { readFile, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { publishProject } from './content.mjs';

const root = new URL('../', import.meta.url);
const curation = JSON.parse(await readFile(new URL('data/curation.json', root), 'utf8'));
// Uses the operator's authenticated GitHub CLI. No credentials are written to
// disk or served. Fetch all first: an access failure leaves the snapshot intact.
const readRepo = (name) => JSON.parse(execFileSync('gh', ['api', `repos/augustoazvdo/${name}`], {encoding:'utf8', stdio:['ignore','pipe','pipe']}));
const projects = curation.projects.map(project => publishProject(project, readRepo(project.repo)));
const profileRepo = readRepo('Augustohfa');
if (profileRepo.name !== 'Augustohfa') throw new Error('Unexpected profile repository');
const output = {profile:curation.profile, syncedAt:new Date().toISOString(), projects};
const destination = new URL('data/projects.json', root);
await writeFile(new URL('data/projects.json.tmp', root), `${JSON.stringify(output, null, 2)}\n`);
await rename(new URL('data/projects.json.tmp', root), destination);
console.log(`Synced ${projects.length} reviewed projects to ${fileURLToPath(destination)}`);
