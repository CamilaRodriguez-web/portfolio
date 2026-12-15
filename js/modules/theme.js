/* Modo claro / oscuro. Guarda la elección en el navegador. */
const KEY = 'meui-theme';
const root = document.documentElement;

const apply = (theme) => {
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  document.querySelectorAll('[data-theme-toggle]').forEach((b) => {
    b.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    b.setAttribute('aria-pressed', String(dark));
  });
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#170b0e' : '#f3ece0');
};

export const initTheme = () => {
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* modo privado */ }
  const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  apply(saved || system);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-theme-toggle]')) return;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem(KEY, next); } catch (err) { /* sin guardar */ }
  });
};
