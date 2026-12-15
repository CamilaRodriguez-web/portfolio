/* Caso abierto: arma el contenido completo de un caso de estudio.
   Lo usan el escritorio (ventana maximizada) y mobile (hoja a pantalla completa). */
import { esc } from './dom.js';

// Los textos "pendiente" no se publican. Se ven solo abriendo el sitio con ?borradores
const SHOW_DRAFTS = new URLSearchParams(location.search).has('borradores');

const hasContent = (s) =>
  Boolean(s.texto || s.cita || s.pasos?.length || s.flujo || s.cifras?.length || s.imagenes?.length || (SHOW_DRAFTS && s.pendiente));

/** Secciones que se muestran (las que solo tienen texto pendiente quedan afuera). */
export const visibleSections = (c) => c.secciones.filter(hasContent);

export const sectionId = (id, i) => `${id}-s${i + 1}`;

const two = (n) => String(n).padStart(2, '0');

const steps = (list) => {
  const cols = list.length === 3 ? 3 : list.length === 4 && list[0].length > 60 ? 2 : Math.min(list.length, 4);
  const short = list.every((t) => t.length <= 40);
  return `<ol class="cs__steps${short ? ' cs__steps--short' : ''}" style="--cols:${cols}">${list
    .map((t, i) => `<li class="cs__step"><span class="cs__step-n" aria-hidden="true">${i + 1}</span>${esc(t)}</li>`)
    .join('')}</ol>`;
};

// Las verticales (o casi cuadradas) van de a 2 por fila; las horizontales y el video, a todo el ancho
const isHalf = (im) => im.tipo !== 'video' && im.ancho && im.alto && im.ancho / im.alto < 1.3;
const size = (im) => (im.ancho && im.alto ? ` width="${im.ancho}" height="${im.alto}"` : '');

// Solo van de a 2 cuando hay dos verticales seguidas; una sola no deja un hueco al lado
const pairUp = (list) => {
  const half = list.map(() => false);
  for (let i = 0; i < list.length - 1; i++) {
    if (list[i].src && list[i + 1].src && isHalf(list[i]) && isHalf(list[i + 1])) half[i] = half[++i] = true;
  }
  return half;
};

const figure = (im, half) => {
  const caption = `<figcaption class="cs__caption">${esc(im.descripcion)}</figcaption>`;
  if (im.tipo === 'video') {
    return `<figure class="cs__fig">
      <video class="cs__video" src="${esc(im.src)}"${im.poster ? ` poster="${esc(im.poster)}"` : ''}${size(im)} controls preload="none" playsinline aria-label="${esc(im.descripcion)}"></video>
      ${caption}</figure>`;
  }
  // Tocar la captura la abre en grande, en otra pestaña
  return `<figure class="cs__fig${half ? ' cs__fig--half' : ''}">
    <a class="cs__zoom" href="${esc(im.src)}" target="_blank" rel="noopener">
      <img class="cs__img" src="${esc(im.src)}" alt="${esc(im.descripcion)}"${size(im)} loading="lazy" decoding="async">
    </a>
    ${caption}</figure>`;
};

const images = (list) => {
  // Sin archivos todavía: lugares reservados, como en el diseño
  if (!list.some((im) => im.src)) {
    return `<div class="cs__media${list.length > 1 ? ' cs__media--2' : ''}">${list
      .map((im) => `<div class="cs__slot cs__slot--empty${im.tipo === 'video' ? ' cs__slot--video' : ''}">${esc(im.descripcion)}</div>`)
      .join('')}</div>`;
  }
  const half = pairUp(list);
  return `<div class="cs__gallery">${list
    .map((im, i) => (im.src ? figure(im, half[i]) :`<div class="cs__slot cs__slot--empty cs__fig">${esc(im.descripcion)}</div>`))
    .join('')}</div>`;
};

const flow = (f) =>
  `<p class="cs__flow"><span class="cs__flow-label">${esc(f.etiqueta)}</span>${f.items
    .map((t, i) => `<span>${esc(t)}</span>${i < f.items.length - 1 ? '<span class="cs__flow-arrow" aria-hidden="true">→</span>' : ''}`)
    .join('')}</p>`;

const stats = (list) =>
  `<div class="cs__stats" style="--cols:${list.length}">${list
    .map((x) => `<div class="cs__stat${x.destacado ? ' cs__stat--hi' : ''}"><p class="cs__stat-v">${esc(x.valor)}</p><p class="cs__stat-t">${esc(x.texto)}</p></div>`)
    .join('')}</div>`;

// El orden de los bloques es el del diseño aprobado
const section = (s, i, id) => `
  <section class="cs__section" id="${sectionId(id, i)}">
    <p class="cs__label">${two(i + 1)} · ${esc(s.etiqueta)}</p>
    <h2 class="cs__h2">${esc(s.titulo)}</h2>
    ${s.texto ? `<p class="cs__text">${esc(s.texto)}</p>` : ''}
    ${SHOW_DRAFTS && s.pendiente ? `<p class="cs__draft"><strong>Pendiente:</strong> ${esc(s.pendiente)}</p>` : ''}
    ${s.cita ? `<blockquote class="cs__quote">${esc(s.cita)}</blockquote>` : ''}
    ${s.pasos?.length ? steps(s.pasos) : ''}
    ${s.imagenes?.length ? images(s.imagenes) : ''}
    ${s.flujo ? flow(s.flujo) : ''}
    ${s.cifras?.length ? stats(s.cifras) : ''}
  </section>`;

/** Índice "En este caso" (solo escritorio). */
export const caseToc = (id, c) => `
  <p class="reader__toc-label">EN ESTE CASO</p>
  ${visibleSections(c).map((s, i) => `<a href="#${sectionId(id, i)}" data-section="${sectionId(id, i)}">${esc(s.indice)}</a>`).join('')}
  <p class="reader__read">${esc(c.lectura)}</p>`;

/**
 * Artículo completo: portada, secciones y cierre.
 * next: { id, case } del siguiente proyecto (o null).
 */
export const caseArticle = (id, c, { next, profile }) => `
  <header class="cs__head">
    <p class="cs__kicker">${esc(c.kicker)}</p>
    <h1 class="cs__title">${esc(c.titulo)}</h1>
    <p class="cs__lead">${esc(c.bajada)}</p>
    <dl class="cs__facts">${c.datos.map((d) => `<div><dt>${esc(d.etiqueta)}</dt><dd>${esc(d.valor)}</dd></div>`).join('')}</dl>
    ${c.portada
      ? `<img class="cs__hero" src="${esc(c.portada)}" alt="${esc(c.portadaAlt)}"${c.portadaAncho ? ` width="${c.portadaAncho}" height="${c.portadaAlto}"` : ''}>`
      : `<div class="cs__hero cs__hero--empty">${esc(c.portadaAlt)}</div>`}
  </header>
  ${visibleSections(c).map((s, i) => section(s, i, id)).join('')}
  <footer class="cs__end">
    <div class="cs__cta">
      <p class="cs__cta-text">¿Te gustó el caso? <em>Hablemos.</em></p>
      <a class="btn" href="mailto:${esc(profile.email)}?subject=${encodeURIComponent(`Consulta desde tu portfolio · ${c.titulo}`)}">Escribime ↗</a>
    </div>
    ${next ? `
    <button class="cs__next" type="button" data-next="${esc(next.id)}">
      <span class="cs__next-text">
        <span class="cs__next-kicker">SIGUIENTE PROYECTO →</span>
        <span class="cs__next-title">${esc(next.case.titulo)}</span>
        <span class="cs__next-lead">${esc(next.case.bajada)}</span>
      </span>
      <span class="cs__next-img">${next.case.portada ? `<img src="${esc(next.case.portada)}" alt="" loading="lazy">` : ''}</span>
    </button>` : ''}
  </footer>`;

/** Datos del siguiente caso, si existe. */
export const nextOf = (c, cases) => (c.siguiente && cases[c.siguiente] ? { id: c.siguiente, case: cases[c.siguiente] } : null);

/** Lleva el scroll a una sección del índice sin tocar la dirección (#id es del caso). */
export const scrollToSection = (scroller, sectionIdValue) => {
  const target = scroller.querySelector(`#${CSS.escape(sectionIdValue)}`);
  if (!target) return;
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
};
