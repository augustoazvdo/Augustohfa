const themeButton = document.querySelector('.theme-toggle');
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
  document.querySelector('.theme-label').textContent = dark ? 'Lights on' : 'Lights off';
}
updateThemeButton();
themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('augusto-theme', theme); } catch { /* Keep working without storage. */ }
  updateThemeButton();
});
const time = document.querySelector('#local-time');
const clock = new Intl.DateTimeFormat('en-GB', {hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'});
function tick() { const now = new Date(); time.textContent = clock.format(now); time.dateTime = now.toISOString(); }
tick();
setInterval(tick, 30000);
const filters = document.querySelector('.filters');
filters.hidden = false;
filters.addEventListener('click', event => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;
  filters.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
  let count = 0;
  document.querySelectorAll('.project-card').forEach(card => {
    card.hidden = selected.dataset.filter !== 'all' && card.dataset.category !== selected.dataset.filter;
    if (!card.hidden) count++;
  });
  document.querySelector('#filter-status').textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown`;
});
