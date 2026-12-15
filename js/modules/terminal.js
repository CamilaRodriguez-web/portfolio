/* Terminal: los comandos se arman solos con los proyectos y los datos personales. */
import { esc } from './dom.js';

const norm = (s) => s.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const ALIASES = {
  ayuda: 'help', '?': 'help', proyecto: 'proyectos', ls: 'proyectos', projects: 'proyectos',
  'sobre mi': 'sobre', about: 'sobre', whoami: 'sobre', mail: 'contacto', email: 'contacto', contact: 'contacto',
  limpiar: 'clear', cls: 'clear', tema: 'theme'
};

/**
 * Crea una terminal dentro de `container`.
 * opciones: { prompt, onOpen(id), chips: true|false, maxLines }
 */
export const createTerminal = (container, { projects, profile, onOpen, prompt = '~ %', chips = false, maxLines = 40 }) => {
  container.classList.add('term');
  container.innerHTML = `
    <div class="term__out" aria-live="polite"></div>
    <label class="term__prompt"><span>${esc(prompt)}</span><input class="term__input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Comando" placeholder="escribí help"></label>
    ${chips ? '<div class="term__chips"></div>' : ''}`;
  const out = container.querySelector('.term__out');
  const input = container.querySelector('.term__input');

  const ids = projects.map((p) => p.id);
  const pad = Math.max(...ids.map((i) => i.length)) + 3;

  const commands = {
    help: () => [`Comandos: proyectos · sobre · cv · contacto · brief · open <${ids.join('|')}> · theme · clear`],
    proyectos: () => projects.map((p) => `${p.id.padEnd(pad)}${p.kicker}`),
    sobre: () => [`${profile.name} · ${profile.location}`, profile.role],
    cv: () => { if (profile.cv && profile.cv !== '#') window.open(profile.cv, '_blank', 'noopener'); return ['Abriendo CV…']; },
    brief: () => { location.href = profile.brief; return ['Abriendo el brief…']; },
    contacto: () => [profile.email, ...profile.links.map((l) => l.url.replace(/^https?:\/\/(www\.)?/, ''))],
    theme: () => { document.querySelector('[data-theme-toggle]')?.click(); return ['Tema cambiado ✦']; }
  };

  const print = (text, isCmd = false) => {
    const line = document.createElement('div');
    line.className = isCmd ? 'term__line--cmd' : '';
    line.textContent = isCmd ? `${prompt} ${text}` : text;
    out.append(line);
    while (out.children.length > maxLines) out.firstChild.remove();
    container.scrollTop = container.scrollHeight;
  };

  const run = (raw) => {
    const text = raw.trim();
    if (!text) return;
    let c = norm(text);
    c = ALIASES[c] || c;
    if (c === 'clear') { out.innerHTML = ''; return; }
    print(text, true);
    const open = c.match(/^(?:open|abrir|ver)\s+(.+)$/);
    if (open) {
      const p = projects.find((x) => norm(x.id) === open[1] || norm(x.title).replace(/\.$/, '') === open[1] || x.id.startsWith(open[1]));
      if (p) { print(`Abriendo ${p.title}…`); onOpen?.(p.id); } else print(`No encontré "${open[1]}". Probá proyectos.`);
      return;
    }
    const cmd = commands[c];
    (cmd ? cmd() : [`No conozco "${text}". Probá help.`]).forEach((l) => print(l));
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { run(input.value); input.value = ''; }
  });

  if (chips) {
    const box = container.querySelector('.term__chips');
    ['help', 'proyectos', 'sobre', 'contacto'].forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'term__chip'; b.textContent = c;
      b.addEventListener('click', () => run(c));
      box.append(b);
    });
  }

  // Mensaje de bienvenida
  print('whoami', true);
  print(profile.role + ' ✦');
  print('ls proyectos', true);
  print(ids.join('   '));
  print(chips ? 'Tocá un comando o escribí help.' : 'Escribí help para ver los comandos.');

  return { run, focus: () => input.focus() };
};
