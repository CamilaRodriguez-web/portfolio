/* Mobile: pantalla de inicio con apps, widget destacado y hojas que suben desde abajo. */
import { esc, html, themeToggle, statusPill, dockItems, character, removeAfterAnimation } from './dom.js';
import { caseMedia, caseInfo } from './case.js';
import { createTerminal } from './terminal.js';
import { caseArticle, nextOf } from './case-reader.js';
import { route } from './router.js';

export const initMobile = (root, { projects, profile, cases }) => {
  const featured = projects.find((p) => p.featured && p.image);

  root.innerHTML = `
    <span class="watermark" aria-hidden="true">${esc(profile.shortName.toLowerCase())}.</span>
    <header class="phone__head">
      <p class="phone__date" data-clock="date"></p>
      <p class="phone__clock" data-clock="time"></p>
      ${statusPill(profile)}
      ${themeToggle()}
    </header>
    <aside class="note" aria-label="Nota">
      <div class="note__top"></div>
      <button class="note__close" type="button" aria-label="Cerrar nota">×</button>
      <p class="note__text">${esc(profile.note.mobile)}</p>
    </aside>
    <nav class="apps" aria-label="Proyectos y secciones"></nav>
    ${character(`${profile.shortName} ilustrada: abrir sobre mí`, 'assets/character/sentada.webp', 'assets/character/parada.webp')}
    <nav class="dock" aria-label="Contacto y redes">${dockItems(profile, { includeInstagram: false })}</nav>`;

  /* ---------- Apps ---------- */
  const isLight = (hex) => {
    const n = parseInt(hex.replace('#', ''), 16);
    return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 200;
  };
  const apps = [
    ...projects.map((p) => `<button class="app" type="button" data-open="${esc(p.id)}"><span class="app__icon ${isLight(p.iconBg) ? 'app__icon--light' : ''}" style="background:${esc(p.iconBg)}"><img src="${esc(p.logo)}" alt=""></span>${esc(p.title)}</button>`),
    `<button class="app" type="button" data-open="about"><span class="app__icon app__icon--about">${esc(profile.shortName[0])}.</span>Sobre mí</button>`,
    `<button class="app" type="button" data-open="term"><span class="app__icon app__icon--term">&gt;_</span>Terminal</button>`
  ];
  if (featured) {
    const widget = `<button class="widget" type="button" data-open="${esc(featured.id)}" aria-label="Caso destacado: ${esc(featured.title)}">
      <img src="${esc(featured.image)}" alt="">
      <span class="widget__tag">DESTACADO</span>
      <span class="widget__text"><span class="widget__title">${esc(featured.title)}</span><span class="widget__badge">${esc(featured.badge || featured.kicker)}</span></span></button>`;
    apps.splice(Math.min(4, apps.length - 1), 0, widget); // después de la primera fila
  }
  const grid = root.querySelector('.apps');
  grid.innerHTML = apps.join('');
  [...grid.children].forEach((el, i) => { el.style.animationDelay = `${0.05 + i * 0.05}s`; });

  /* ---------- Hojas ---------- */
  let current = null; // { sheet, backdrop, opener, caseId }
  let caseOpener = null;

  const removeSheet = ({ animate = true } = {}) => {
    if (!current) return;
    const { sheet, backdrop, opener } = current;
    current = null;
    if (animate) removeAfterAnimation(sheet); else sheet.remove();
    backdrop.remove();
    document.body.style.overflow = '';
    opener?.focus();
  };

  // Los casos tienen dirección propia: cerrarlos pasa por el router (así el Atrás queda en orden)
  const closeSheet = () => {
    if (current?.caseId) route.close();
    else removeSheet();
  };

  const mountSheet = (sheet, opener, caseId = null) => {
    if (current) { current.sheet.remove(); current.backdrop.remove(); current = null; }
    const backdrop = html('<div class="sheet-backdrop"></div>');
    backdrop.addEventListener('click', closeSheet);
    sheet.querySelector('.sheet__close').addEventListener('click', closeSheet);
    document.body.append(backdrop, sheet);
    document.body.style.overflow = 'hidden';
    current = { sheet, backdrop, opener, caseId };
    sheet.querySelector('.sheet__close').focus();
  };

  /* Caso completo en una hoja a pantalla completa, en una columna y sin índice */
  const fillCase = (sheet, id) => {
    const c = cases[id];
    const p = projects.find((x) => x.id === id);
    sheet.setAttribute('aria-label', `Caso: ${c.titulo}`);
    const ext = sheet.querySelector('.sheet__ext');
    ext.hidden = !p?.link || p.link === '#';
    if (!ext.hidden) ext.href = p.link;
    sheet.querySelector('.cs').innerHTML = caseArticle(id, c, { next: nextOf(c, cases), profile });
    sheet.scrollTop = 0;
  };

  const showCase = (id) => {
    if (current?.caseId === id) return;
    if (current?.caseId) { // "Siguiente proyecto": se cambia el contenido sin cerrar la hoja
      current.caseId = id;
      fillCase(current.sheet, id);
      current.sheet.querySelector('.sheet__close').focus({ preventScroll: true });
      return;
    }
    const sheet = html(`<section class="sheet sheet--case" role="dialog" aria-modal="true" aria-label="">
      <div class="sheet__bar">
        <span class="sheet__grip"><span></span></span>
        <a class="sheet__ext" target="_blank" rel="noopener">Ver en Behance ↗</a>
        <button class="sheet__close" type="button" aria-label="Cerrar caso">×</button>
      </div>
      <article class="cs"></article>
    </section>`);
    sheet.addEventListener('click', (e) => {
      const next = e.target.closest('[data-next]');
      if (next) route.open(next.dataset.next);
    });
    fillCase(sheet, id);
    mountSheet(sheet, caseOpener, id);
    caseOpener = null;
  };

  const openSheet = (id, opener) => {
    if (cases[id] && projects.some((p) => p.id === id)) { caseOpener = opener; route.open(id); return; }
    let sheet;
    if (id === 'term') {
      sheet = html(`<section class="sheet sheet--term" role="dialog" aria-modal="true" aria-label="Terminal">
        <button class="sheet__close" type="button" aria-label="Cerrar">×</button><div class="sheet__body--term"></div></section>`);
      createTerminal(sheet.querySelector('.sheet__body--term'), { projects, profile, chips: true, onOpen: (pid) => openSheet(pid, opener) });
    } else if (id === 'about') {
      sheet = html(`<section class="sheet" role="dialog" aria-modal="true" aria-label="Sobre mí">
        <div class="sheet__grip"><span></span></div><button class="sheet__close" type="button" aria-label="Cerrar">×</button>
        <div class="sheet__body">
          <p class="case__kicker">Sobre mí</p>
          <h2 class="case__title">${esc(profile.shortName)}</h2>
          <p class="case__summary">${esc(profile.about)}</p>
          <dl class="case__details"><dt>Hago</dt><dd>UX/UI · Front-end</dd><dt>Desde</dt><dd>${esc(profile.location)}</dd></dl>
          <a class="btn" href="${esc(profile.brief)}">Contame tu proyecto →</a>
          <a class="link-arrow" href="mailto:${esc(profile.email)}">O escribime por mail →</a>
        </div></section>`);
    } else {
      const p = projects.find((x) => x.id === id);
      if (!p) return;
      sheet = html(`<section class="sheet" role="dialog" aria-modal="true" aria-label="${esc(p.title)}">
        <div class="sheet__grip"><span></span></div><button class="sheet__close" type="button" aria-label="Cerrar">×</button>
        <div class="sheet__body">${caseMedia(p)}${caseInfo(p, profile)}</div></section>`);
      // en mobile la imagen va debajo del título: la movemos
      const body = sheet.querySelector('.sheet__body');
      body.insertBefore(body.querySelector('.case__media'), body.querySelector('.case__summary'));
    }
    mountSheet(sheet, opener);
  };

  const mobileActive = window.matchMedia('(max-width: 899px)');
  const onRoute = (id) => {
    if (!mobileActive.matches) { if (current?.caseId) removeSheet({ animate: false }); return; }
    if (id) showCase(id);
    else if (current?.caseId) removeSheet();
  };
  route.onChange(onRoute);

  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open]');
    if (t) openSheet(t.dataset.open, t);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });

  /* ---------- Nota ---------- */
  const note = root.querySelector('.note');
  note.querySelector('.note__close').addEventListener('click', () => removeAfterAnimation(note));

  /* ---------- Personaje: un toque cambia la pose, dos toques seguidos abren sobre mí ---------- */
  const pj = root.querySelector('.character');
  let last = 0;
  pj.addEventListener('click', () => {
    const t = Date.now();
    if (t - last < 350) { openSheet('about', pj); pj.classList.remove('is-alt'); } else pj.classList.toggle('is-alt');
    last = t;
  });

  // Si entraron con un link a un caso (#smart-lab), se abre directo
  if (route.current()) onRoute(route.current());
};
