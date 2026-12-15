/* Punto de entrada: junta los datos con los módulos. */
import { projects } from './data/projects.js';
import { profile } from './data/profile.js';
import { cases } from './data/cases.js';
import { initTheme } from './modules/theme.js';
import { initIntro } from './modules/intro.js';
import { initDesktop } from './modules/desktop.js';
import { initMobile } from './modules/mobile.js';
import { route } from './modules/router.js';
import { startClock } from './modules/dom.js';

const data = { projects, profile, cases };
initTheme();
initIntro();
// Solo tienen dirección propia (#id) los proyectos que tienen caso
route.init(projects.filter((p) => cases[p.id]).map((p) => p.id));

// Cada vista se arma la primera vez que se necesita (así el escritorio mide bien la pantalla).
const wide = window.matchMedia('(min-width: 900px)');
const built = { desktop: false, mobile: false };
const build = () => {
  if (wide.matches && !built.desktop) { initDesktop(document.getElementById('desktop'), data); built.desktop = true; }
  if (!wide.matches && !built.mobile) { initMobile(document.getElementById('mobile'), data); built.mobile = true; }
  startClock();
};
build();
wide.addEventListener('change', () => { build(); route.refresh(); });
