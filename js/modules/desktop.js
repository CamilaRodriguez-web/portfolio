/* Escritorio: íconos, ventanas, nota, personaje y dock. */
import { esc, html, icons, themeToggle, statusPill, dockItems, character, removeAfterAnimation } from './dom.js';
import { caseMedia, caseInfo } from './case.js';
import { createTerminal } from './terminal.js';
import { makeDraggable } from './drag.js';
import { caseArticle, caseToc, nextOf, scrollToSection } from './case-reader.js';
import { route } from './router.js';

const SEEN_KEY = 'meui-seen';
const WIDTH = { project: 840, about: 560, term: 500 };

export const initDesktop = (root, { projects, profile, cases }) => {
  /* ---------- Estructura ---------- */
  root.innerHTML = `
    <span class="watermark" aria-hidden="true">${esc(profile.shortName.toLowerCase())}.</span>
    <nav class="menubar" aria-label="Menú">
      <strong class="menubar__brand">✦ meui OS</strong>
      <button class="menubar__item" type="button" data-open="${esc(projects[0].id)}">Proyectos</button>
      <button class="menubar__item" type="button" data-open="about">Sobre mí</button>
      <a class="menubar__item" href="${esc(profile.cv)}" target="_blank" rel="noopener">CV</a>
      <a class="menubar__item" href="${esc(profile.brief)}">Trabajemos</a>
      ${statusPill(profile)}
      ${themeToggle()}
      <span class="menubar__clock" data-clock="menubar"></span>
    </nav>
    <div class="icons" role="list"></div>
    <aside class="note" aria-label="Nota">
      <div class="note__top"><button class="note__close" type="button" aria-label="Cerrar nota"><span></span></button></div>
      <p class="note__text">${profile.note.desktop}</p>
    </aside>
    ${character(`${profile.shortName} ilustrada: abrir sobre mí. Se puede arrastrar.`, 'assets/character/parada.webp', 'assets/character/sentada.webp')}
    <nav class="dock" aria-label="Contacto y redes">${dockItems(profile)}</nav>`;

  /* ---------- Íconos: uno por proyecto + sobre mí + terminal ---------- */
  const iconsBox = root.querySelector('.icons');
  const entries = [
    ...projects.map((p) => ({
      id: p.id,
      label: p.title,
      art: `<span class="folder">${icons.folder}</span>`
    })),
    { id: 'about', label: 'sobre-mi.txt', art: icons.doc },
    { id: 'term', label: 'terminal', art: icons.terminal }
  ];
  entries.forEach((e, i) => {
    const btn = html(`<button class="icon" type="button" role="listitem" data-open="${esc(e.id)}" style="animation-delay:${0.1 + i * 0.08}s">${e.art}<span class="icon__label">${esc(e.label)}</span></button>`);
    iconsBox.append(btn);
  });

  /* ---------- Ventanas ---------- */
  const windows = new Map();
  let z = 10;
  let cascade = 0;
  let seen = new Set();
  try { seen = new Set(JSON.parse(sessionStorage.getItem(SEEN_KEY) || '[]')); } catch (e) { /* nada */ }

  const markIcons = () => {
    root.querySelectorAll('.icon').forEach((b) => {
      b.classList.toggle('is-open', windows.has(b.dataset.open));
      b.classList.toggle('is-seen', seen.has(b.dataset.open) && !windows.has(b.dataset.open));
    });
  };

  const focus = (win) => {
    windows.forEach((w) => w.classList.remove('is-front'));
    win.style.zIndex = ++z;
    win.classList.add('is-front');
  };

  const bar = (title) => `
    <div class="window__bar">
      <div class="dots"><button class="dot-btn" type="button" data-close aria-label="Cerrar ventana"><span class="dot dot--close"></span></button><span class="dot dot--min"></span><span class="dot dot--max"></span></div>
      <span class="window__title">${esc(title)}</span>
    </div>`;

  const build = (id) => {
    if (id === 'term') {
      const win = html(`<section class="window window--term" aria-label="Terminal">${bar('terminal')}<div class="window__body--term"></div></section>`);
      const t = createTerminal(win.querySelector('.window__body--term'), { projects, profile, prompt: 'camila@meui ~ %', onOpen: (pid) => open(pid, { keepTermFront: true }) });
      win.addEventListener('click', (e) => { if (!e.target.closest('button')) t.focus(); });
      return { win, kind: 'term' };
    }
    if (id === 'about') {
      const win = html(`<section class="window" aria-label="sobre-mi.txt">${bar('sobre-mi.txt')}
        <div class="window__body--about">
          <p>Hola, soy <em>${esc(profile.shortName)}</em>. ${esc(profile.about)}</p>
          <p class="about__meta">${esc(profile.location)} · <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></p>
          <a class="btn" href="${esc(profile.brief)}">Contame tu proyecto →</a>
        </div></section>`);
      return { win, kind: 'about' };
    }
    const p = projects.find((x) => x.id === id);
    if (!p) return null;
    const win = html(`<section class="window" aria-label="${esc(p.title)}">${bar(p.id)}
      <div class="window__body--case">${caseMedia(p)}<div class="case__info">${caseInfo(p, profile, { hasCase: Boolean(cases[p.id]) })}</div></div></section>`);
    return { win, kind: 'project' };
  };

  const place = (win, kind) => {
    const w = Math.min(WIDTH[kind], root.clientWidth - 200);
    win.style.width = `${w}px`;
    if (kind === 'term') {
      win.style.left = `${Math.max(180, root.clientWidth - w - 80)}px`;
      win.style.top = `${Math.max(90, root.clientHeight - 420)}px`;
    } else {
      const step = (cascade++ % 5) * 36;
      win.style.left = `${Math.min(170 + step, root.clientWidth - w - 20)}px`;
      win.style.top = `${70 + step}px`;
    }
  };

  function open(id, { keepTermFront = false } = {}) {
    let win = windows.get(id);
    if (!win) {
      const built = build(id);
      if (!built) return;
      win = built.win;
      place(win, built.kind);
      root.append(win);
      windows.set(id, win);
      win.addEventListener('pointerdown', () => focus(win));
      win.querySelector('[data-close]').addEventListener('click', (e) => { e.stopPropagation(); close(id); });
      makeDraggable(win, { handle: win.querySelector('.window__bar'), area: root, ignore: 'button' });
    }
    focus(win);
    if (keepTermFront && windows.has('term')) focus(windows.get('term'));
    markSeen(id);
  }

  function markSeen(id) {
    seen.add(id);
    try { sessionStorage.setItem(SEEN_KEY, JSON.stringify([...seen])); } catch (e) { /* nada */ }
    markIcons();
  }

  function close(id) {
    const win = windows.get(id);
    if (!win) return;
    windows.delete(id);
    removeAfterAnimation(win);
    markIcons();
  }

  root.addEventListener('click', (e) => {
    const c = e.target.closest('[data-case]');
    if (c) { caseOpener = c; route.open(c.dataset.case); return; }
    const t = e.target.closest('[data-open]');
    if (t) open(t.dataset.open);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || getComputedStyle(root).display === 'none') return;
    if (!document.getElementById('intro')?.hidden) return; // la intro maneja su propio Escape
    if (reader) { route.close(); return; }
    const front = [...windows.entries()].sort((a, b) => b[1].style.zIndex - a[1].style.zIndex)[0];
    if (front) close(front[0]);
  });

  /* ---------- Caso abierto: la ventana se expande dentro de la página ---------- */
  let reader = null;
  let readerId = null;
  let caseOpener = null; // botón que abrió el caso, para devolverle el foco

  const showReader = (id) => {
    const c = cases[id];
    const p = projects.find((x) => x.id === id);
    if (!reader) {
      reader = html(`<section class="reader" aria-label="">
        <div class="reader__bar">
          <div class="dots">
            <button class="dot-btn" type="button" data-close-case aria-label="Cerrar caso"><span class="dot dot--close"></span></button>
            <span class="dot dot--min"></span>
            <button class="dot-btn" type="button" data-close-case aria-label="Achicar ventana"><span class="dot dot--max"></span></button>
          </div>
          <span class="reader__url"></span>
          <span class="reader__actions">
            <a class="reader__ext" target="_blank" rel="noopener">Ver en Behance ↗</a>
            <button class="reader__shrink" type="button" data-close-case>Achicar ↙</button>
          </span>
        </div>
        <div class="reader__scroll" tabindex="-1">
          <div class="reader__grid"><nav class="reader__toc" aria-label="Secciones del caso"></nav><article class="cs"></article></div>
        </div>
      </section>`);
      reader.addEventListener('click', (e) => {
        if (e.target.closest('[data-close-case]')) { route.close(); return; }
        const next = e.target.closest('[data-next]');
        if (next) { route.open(next.dataset.next); return; }
        const link = e.target.closest('[data-section]');
        if (link) { e.preventDefault(); scrollToSection(reader.querySelector('.reader__scroll'), link.dataset.section); }
      });
      root.append(reader);
    }
    readerId = id;
    reader.setAttribute('aria-label', `Caso: ${c.titulo}`);
    reader.querySelector('.reader__url').textContent = `meui.design/#${id}`;
    const ext = reader.querySelector('.reader__ext');
    ext.hidden = !p?.link || p.link === '#';
    if (!ext.hidden) ext.href = p.link;
    reader.querySelector('.reader__toc').innerHTML = caseToc(id, c);
    reader.querySelector('.cs').innerHTML = caseArticle(id, c, { next: nextOf(c, cases), profile });
    const scroller = reader.querySelector('.reader__scroll');
    scroller.scrollTop = 0;
    scroller.focus({ preventScroll: true });
    markSeen(id);
  };

  const hideReader = () => {
    if (!reader) return;
    const r = reader;
    const id = readerId;
    reader = null;
    readerId = null;
    removeAfterAnimation(r);
    // "Achicar": vuelve a la ventana chica del proyecto
    if (projects.some((p) => p.id === id)) open(id);
    (windows.get(id)?.querySelector('[data-case]') || (caseOpener?.isConnected && caseOpener))?.focus();
    caseOpener = null;
  };

  const desktopActive = window.matchMedia('(min-width: 900px)');
  const onRoute = (id) => {
    if (!desktopActive.matches) return;
    if (id) showReader(id); else hideReader();
  };
  route.onChange(onRoute);

  /* ---------- Nota ---------- */
  const note = root.querySelector('.note');
  note.querySelector('.note__close').addEventListener('click', () => removeAfterAnimation(note));

  /* ---------- Personaje: se arrastra; hover cambia de pose; clic abre sobre mí ---------- */
  const pj = root.querySelector('.character');
  pj.style.left = '24px';
  pj.style.top = `${Math.max(140, root.clientHeight - 340)}px`;
  pj.addEventListener('pointerenter', () => pj.classList.add('is-alt'));
  pj.addEventListener('pointerleave', () => pj.classList.remove('is-alt'));
  pj.addEventListener('focus', () => pj.classList.add('is-alt'));
  pj.addEventListener('blur', () => pj.classList.remove('is-alt'));
  const wasDragged = makeDraggable(pj, { area: root, ignore: null, margin: 60 });
  pj.addEventListener('click', () => { if (!wasDragged()) open('about'); });

  /* ---------- Estado inicial: el primer proyecto y la terminal abiertos ---------- */
  open(projects[0].id);
  open('term');
  seen.delete('term');
  markIcons();

  // Si entraron con un link a un caso (#smart-lab), se abre directo
  if (route.current()) onRoute(route.current());
};
