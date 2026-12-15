/* Utilidades chicas que usan todos los módulos */

/** Escapa texto para insertarlo dentro de HTML. */
export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Crea un elemento a partir de un string de HTML (un solo nodo raíz). */
export const html = (markup) => {
  const t = document.createElement('template');
  t.innerHTML = markup.trim();
  return t.content.firstElementChild;
};

/** Íconos SVG usados en varios lugares. */
export const icons = {
  mail: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  linkedin: '<span style="font-weight:700;font-size:19px" aria-hidden="true">in</span>',
  behance: '<span style="font-weight:700;font-size:18px" aria-hidden="true">Bē</span>',
  github: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/></svg>',
  instagram: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  moon: '<svg class="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',
  sun: '<svg class="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  folder: '<svg viewBox="0 0 64 50" aria-hidden="true"><path d="M2 8a6 6 0 0 1 6-6h16l6 6h26a6 6 0 0 1 6 6v28a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6z" fill="#6e1f2e"/><path d="M2 16h60v26a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6z" fill="#8a3a48"/></svg>',
  doc: '<svg width="44" height="54" viewBox="0 0 44 54" aria-hidden="true"><rect x="1" y="1" width="42" height="52" rx="6" fill="var(--surface)" stroke="var(--line)"/><rect x="9" y="12" width="26" height="3" rx="1.5" fill="#6e1f2e"/><rect x="9" y="20" width="22" height="2" rx="1" fill="var(--line)"/><rect x="9" y="26" width="24" height="2" rx="1" fill="var(--line)"/><rect x="9" y="32" width="18" height="2" rx="1" fill="var(--line)"/></svg>',
  terminal: '<svg width="60" height="48" viewBox="0 0 60 48" aria-hidden="true"><rect width="60" height="48" rx="10" fill="#3d0f19"/><path d="M14 16l8 8-8 8M26 32h14" stroke="#f2e3b3" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

/** Botón para cambiar de tema (el módulo theme.js le da vida). */
export const themeToggle = () =>
  `<button class="theme-toggle" type="button" data-theme-toggle aria-label="Cambiar a modo oscuro">${icons.moon}${icons.sun}</button>`;

/** Pill de disponibilidad. */
export const statusPill = (profile) =>
  profile.available
    ? `<a class="status" href="${esc(profile.brief || `mailto:${profile.email}`)}"><span class="status__dot" aria-hidden="true"></span>${esc(profile.availableText)}</a>`
    : '';

/** Links del dock: mail, CV y redes. Los mismos en escritorio y mobile. */
export const dockItems = (profile, { includeInstagram = true } = {}) => {
  const items = [
    `<a class="dock__item dock__item--mail" data-label="Mail" aria-label="Mandar un mail" href="mailto:${esc(profile.email)}">${icons.mail}</a>`,
    `<a class="dock__item dock__item--cv" data-label="CV" aria-label="Ver CV" href="${esc(profile.cv)}" target="_blank" rel="noopener">CV</a>`,
    ...profile.links
      .filter((l) => includeInstagram || l.id !== 'instagram')
      .map((l) => `<a class="dock__item" data-label="${esc(l.label)}" aria-label="${esc(l.label)}" href="${esc(l.url)}" target="_blank" rel="noopener">${icons[l.id] || esc(l.label[0])}</a>`)
  ];
  return items.join('');
};

/** Personaje: dos poses que se intercambian. */
export const character = (label, a, b) =>
  `<button class="character" type="button" aria-label="${esc(label)}"><img class="pose-a" src="${a}" alt=""><img class="pose-b" src="${b}" alt=""></button>`;

/** Fecha y hora en español: "lun 14 dic" y "10:24". */
export const now = () => {
  const d = new Date();
  const day = d.toLocaleDateString('es-AR', { weekday: 'short' }).replace('.', '');
  const month = d.toLocaleDateString('es-AR', { month: 'short' }).replace('.', '');
  const time = d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false });
  return { short: `${day} ${d.getDate()} ${month}`, long: d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'short' }).replace('.', ''), time };
};

/** Actualiza la hora cada 20 segundos en todos los [data-clock]. */
let clockTimer = null;
export const startClock = (root = document) => {
  const tick = () => {
    const n = now();
    root.querySelectorAll('[data-clock]').forEach((el) => {
      const f = el.dataset.clock;
      el.textContent = f === 'time' ? n.time : f === 'date' ? `✦ meui OS · ${n.long}` : `${n.short}  ${n.time}`;
    });
  };
  tick();
  if (!clockTimer) clockTimer = setInterval(tick, 20000);
};

/** Espera a que termine una animación de salida y después saca el elemento. */
export const removeAfterAnimation = (el, cls = 'is-closing') => {
  el.classList.add(cls);
  const done = () => el.remove();
  el.addEventListener('animationend', done, { once: true });
  setTimeout(done, 400); // por si el navegador reduce animaciones
};
