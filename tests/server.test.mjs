import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

test('the dev server serves the site, never source data or traversal paths', async (t) => {
  const child = spawn(process.execPath, ['scripts/serve.mjs','--dev'], {cwd:new URL('../',import.meta.url),env:{...process.env,PORT:'0'},stdio:['ignore','pipe','pipe']});
  t.after(()=>child.kill());
  const timer = setTimeout(()=>child.kill(),10000);
  t.after(()=>clearTimeout(timer));
  const [output] = await once(child.stdout,'data');
  const port = output.toString().match(/:(\d+)/)?.[1];
  assert.ok(port,'server reported a bound port');
  const base = `http://127.0.0.1:${port}`;
  const page = await fetch(base);
  assert.equal(page.status,200);
  const html = await page.text();
  assert.match(html,/WePlan Educação/);
  assert.doesNotMatch(html,/<!-- PROJECTS -->/);
  assert.equal((await fetch(base+'/style.css')).headers.get('content-type'),'text/css; charset=utf-8');
  for (const path of ['/data/curation.json','/data/projects.json','/.git/config','/%2e%2e%2fpackage.json','/missing','/%ZZ']) {
    const response = await fetch(base+path);
    assert.ok([403,404].includes(response.status),path);
  }
  assert.equal((await fetch(base,{method:'POST'})).status,405);
  const head = await fetch(base,{method:'HEAD'});
  assert.equal(head.status,200);
  assert.equal(await head.text(),'');
});
