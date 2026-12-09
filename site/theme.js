(() => {
  let saved;
  try { saved = localStorage.getItem('augusto-theme'); } catch { /* Storage is optional. */ }
  document.documentElement.dataset.theme = saved === 'dark' || saved === 'light' ? saved : 'light';
})();
