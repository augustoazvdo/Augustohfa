export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

// Only reviewed presentation fields and a public URL may reach the browser.
// Never spread the GitHub API response into this object.
export function publishProject(curated, metadata) {
  if (metadata.name !== curated.repo || typeof metadata.private !== 'boolean') throw new Error('Unexpected repository metadata');
  const {id, title, category, kind, description, detail, mark, color, stack} = curated;
  return {id, title, category, kind, description, detail, mark, color, stack,
    source: metadata.private ? null : `https://github.com/augustoazvdo/${encodeURIComponent(metadata.name)}`};
}

export function renderProjects(projects) {
  return projects.map((p, i) => `<article class="project-card" data-category="${escapeHtml(p.category)}">
    <div class="project-top"><span class="project-mark ${escapeHtml(p.color)}" aria-hidden="true">${escapeHtml(p.mark)}</span><span class="project-number">0${i + 1}</span></div>
    <p class="eyebrow">${escapeHtml(p.kind)}</p><h3>${escapeHtml(p.title)}</h3><p class="project-description">${escapeHtml(p.description)}</p>
    <details><summary>Take a closer look <span aria-hidden="true">+</span></summary><div class="project-detail"><p>${escapeHtml(p.detail)}</p><ul class="stack" aria-label="Technologies">${p.stack.map(s=>`<li>${escapeHtml(s)}</li>`).join('')}</ul>${p.source ? `<a class="text-link" href="${escapeHtml(p.source)}" target="_blank" rel="noopener noreferrer">View on GitHub <span aria-hidden="true">↗</span></a>` : '<p class="source-note">The code for this project isn’t public.</p>'}</div></details>
  </article>`).join('\n');
}
