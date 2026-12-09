import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { publishProject, renderProjects } from '../scripts/content.mjs';

const curated = {repo:'example',id:'example',title:'An example',category:'tools',kind:'Tool',description:'A useful tool',detail:'Details',mark:'a',color:'olive',stack:['Python']};
test('private repository responses cannot leak links or unreviewed data', () => {
  const published = publishProject(curated, {name:'example',private:true,html_url:'https://github.com/private',description:'UNREVIEWED',token:'SECRET',owner:{email:'PRIVATE'}});
  assert.equal(published.source, null);
  const html = renderProjects([published]);
  for (const forbidden of ['github.com','UNREVIEWED','SECRET','PRIVATE']) assert.equal(html.includes(forbidden), false);
  assert.match(html,/code for this project isn’t public/);
});
test('public project links are generated from the reviewed owner and repository', () => {
  assert.equal(publishProject(curated, {name:'example',private:false}).source,'https://github.com/augustoazvdo/example');
});
test('sync fails closed when visibility is missing or repository mismatches', () => {
  assert.throws(()=>publishProject(curated,{name:'example'}));
  assert.throws(()=>publishProject(curated,{name:'other',private:false}));
});
test('project copy is escaped in pre-rendered HTML', () => {
  const html = renderProjects([{...curated,source:null,title:'<img onerror="alert(1)">',detail:'<script>bad()</script>',stack:['<b>']}]);
  assert.doesNotMatch(html,/<script>|<img|<b>/);
  assert.match(html,/&lt;script&gt;/);
});
test('the checked-in snapshot never links a private project', async () => {
  const {projects} = JSON.parse(await readFile(new URL('../data/projects.json',import.meta.url),'utf8'));
  assert.equal(projects.length,7);
  const privateIds=['weplan','atlas','wavelink','bootstrap','mac-bootstrap'];
  projects.filter(p=>privateIds.includes(p.id)).forEach(p=>assert.equal(p.source,null));
  assert.equal(projects.filter(p=>p.source).length,2);
  assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);
});
