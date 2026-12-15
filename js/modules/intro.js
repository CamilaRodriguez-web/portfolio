/* Intro en video: horizontal en escritorio, vertical en celulares.
   Se muestra una vez por visita (si recargás la pestaña no se repite). */
const VIDEOS = {
  wide: { src: 'assets/intro/intro-horizontal.mp4', poster: 'assets/intro/intro-horizontal.jpg' },
  tall: { src: 'assets/intro/intro-vertical.mp4', poster: 'assets/intro/intro-vertical.jpg' }
};
const KEY = 'meui-intro-seen';
const MAX_MS = 9000; // si el video no carga, igual se va

export const initIntro = () => {
  const box = document.getElementById('intro');
  if (!box) return;
  let seen = false;
  try { seen = sessionStorage.getItem(KEY) === '1'; } catch (e) { /* sin storage */ }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (seen || reduced) return;

  const video = box.querySelector('video');
  const { src, poster } = window.matchMedia('(min-width: 900px)').matches ? VIDEOS.wide : VIDEOS.tall;
  video.poster = poster;
  box.style.setProperty('--intro-poster', `url("${new URL(poster, document.baseURI).href}")`);
  video.src = src;
  video.muted = true; // el navegador solo permite autoplay sin sonido
  box.hidden = false;
  document.body.style.overflow = 'hidden';

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* nada */ }
    box.classList.add('is-leaving');
    document.body.style.overflow = '';
    setTimeout(() => { box.hidden = true; video.pause(); video.removeAttribute('src'); video.load(); }, 750);
  };

  video.play().catch(() => { /* si no puede reproducir, queda el póster */ });
  video.addEventListener('ended', close);
  video.addEventListener('error', close);
  const timer = setTimeout(close, MAX_MS);
  video.addEventListener('playing', () => clearTimeout(timer), { once: true }); // si arrancó, que termine entero

  box.querySelector('[data-intro-skip]').addEventListener('click', () => { clearTimeout(timer); close(); });
  const sound = box.querySelector('[data-intro-sound]');
  sound.addEventListener('click', () => {
    video.muted = !video.muted;
    sound.setAttribute('aria-pressed', String(!video.muted));
    sound.textContent = video.muted ? 'Activar sonido' : 'Silenciar';
    clearTimeout(timer); // con sonido, dejamos que termine el video
  });
  document.addEventListener('keydown', function onKey(e) {
    if (e.key === 'Escape') { close(); document.removeEventListener('keydown', onKey); }
  });
};
