/* Contenido de un caso: el mismo para la ventana del escritorio y la hoja de mobile */
import { esc } from './dom.js';

export const caseMedia = (p) =>
  p.image
    ? `<img class="case__media" src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy">`
    : `<div class="case__media case__media--empty" style="aspect-ratio:16/10">${esc(p.title)} · captura</div>`;

/* Si el proyecto tiene caso de estudio (cases.js), el botón lo abre acá mismo.
   Si no, queda el link externo de siempre. */
export const caseInfo = (p, profile, { hasCase = false } = {}) => `
  <p class="case__kicker">${esc(p.kicker)}</p>
  <h2 class="case__title">${esc(p.title)}</h2>
  <p class="case__summary">${esc(p.summary)}</p>
  <dl class="case__details">${p.details.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
  ${hasCase
    ? `<button class="btn" type="button" data-case="${esc(p.id)}">Abrir caso →</button>`
    : `<a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">Ver caso completo →</a>`}
  <a class="link-arrow" href="mailto:${esc(profile.email)}?subject=${encodeURIComponent('Consulta desde tu portfolio')}">¿Te interesa? Escribime ↗</a>`;
