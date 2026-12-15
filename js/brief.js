/* Formulario de brief (brief.html).
   Las preguntas viven en js/data/brief.js.
   Envío: con profile.briefKey (web3forms.com) llega directo a tu mail;
   sin clave, abre el correo del cliente con las respuestas ya escritas. */
import { brief } from './data/brief.js';
import { profile } from './data/profile.js';
import { esc, themeToggle } from './modules/dom.js';
import { initTheme } from './modules/theme.js';

const root = document.getElementById('brief');
const pad = (n) => String(n).padStart(2, '0');

const field = (f) => {
  const id = `f-${f.name}`;
  const req = f.required ? ' <span class="brief__req" aria-hidden="true">*</span>' : '';
  if (f.type === 'choice' || f.type === 'multi') {
    const kind = f.type === 'multi' ? 'checkbox' : 'radio';
    const opts = f.options.map((o) =>
      `<label class="brief__option"><input type="${kind}" name="${esc(f.name)}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('');
    return `<fieldset class="brief__field" data-field="${esc(f.name)}"${f.required ? ' data-required' : ''}>
      <legend class="brief__label">${esc(f.label)}${req}</legend>
      ${f.type === 'multi' ? '<p class="brief__hint">Podés elegir más de una.</p>' : ''}
      <div class="brief__options">${opts}</div></fieldset>`;
  }
  const common = `id="${id}" name="${esc(f.name)}" class="brief__input"${f.required ? ' required' : ''}${f.placeholder ? ` placeholder="${esc(f.placeholder)}"` : ''}${f.autocomplete ? ` autocomplete="${esc(f.autocomplete)}"` : ''}`;
  const input = f.type === 'textarea' ? `<textarea ${common} rows="3"></textarea>` : `<input type="${esc(f.type)}" ${common}>`;
  return `<div class="brief__field" data-field="${esc(f.name)}"><label class="brief__label" for="${id}">${esc(f.label)}${req}</label>${input}</div>`;
};

root.innerHTML = `
  <header class="brief__top">
    <a class="brief__logo" href="index.html" aria-label="meUI, volver al portfolio">
      <span class="brief__logo-me">me</span><span class="brief__logo-ui">UI</span><span class="brief__logo-dot">.</span>
    </a>
    <div class="brief__top-right">
      <a class="brief__back" href="index.html">← Ver el portfolio</a>
      ${themeToggle()}
    </div>
  </header>
  <div class="brief__head">
    <p class="brief__kicker">${esc(brief.kicker)}</p>
    <h1 class="brief__title">${brief.title}</h1>
    <p class="brief__intro">${esc(brief.intro)}</p>
  </div>
  <form class="brief__form" novalidate>
    ${brief.sections.map((s, i) => `<section class="brief__section" aria-labelledby="s-${i}">
      <h2 class="brief__legend" id="s-${i}"><span class="brief__num">${pad(i + 1)}</span>${esc(s.title)}</h2>
      ${s.fields.map(field).join('')}</section>`).join('')}
    <input class="brief__honey" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="brief__actions">
      <button class="btn brief__submit" type="submit">Enviar brief →</button>
      <p class="brief__hint">${profile.briefKey ? 'Te respondo en 48 horas hábiles.' : 'Se abre tu correo con las respuestas listas para enviar.'}</p>
    </div>
    <p class="brief__error" role="alert" hidden></p>
  </form>`;

initTheme();

const form = root.querySelector('form');
const errorBox = root.querySelector('.brief__error');
const fields = brief.sections.flatMap((s) => s.fields);

const answers = () => {
  const data = new FormData(form);
  return fields.map((f) => [f.label, data.getAll(f.name).map(String).map((v) => v.trim()).filter(Boolean).join(', ')]);
};

const validate = () => {
  const missing = [];
  fields.filter((f) => f.required).forEach((f) => {
    const box = form.querySelector(`[data-field="${f.name}"]`);
    const input = box.querySelector('.brief__input');
    const ok = input ? input.value.trim() && input.checkValidity() : box.querySelector('input:checked');
    if (input) input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (!ok) missing.push(f);
  });
  return missing;
};

const showDone = () => {
  root.querySelector('.brief__head').hidden = true;
  form.replaceWith(Object.assign(document.createElement('section'), {
    className: 'brief__done',
    innerHTML: `<h2 class="brief__title">${brief.done.title}</h2><p class="brief__intro">${esc(brief.done.text)}</p>
      <a class="btn" href="index.html">Ver mis proyectos →</a>`
  }));
  root.querySelector('.brief__done h2').setAttribute('tabindex', '-1');
  root.querySelector('.brief__done h2').focus();
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorBox.hidden = true;
  const missing = validate();
  if (missing.length) {
    errorBox.textContent = `Falta completar: ${missing.map((f) => f.label.replace(/^¿|\?$/g, '')).join(', ')}.`;
    errorBox.hidden = false;
    const first = form.querySelector(`[data-field="${missing[0].name}"] input, [data-field="${missing[0].name}"] textarea`);
    first?.focus();
    return;
  }
  if (form.botcheck.checked) return; // bot
  const list = answers();
  const name = new FormData(form).get('nombre');

  if (!profile.briefKey) {
    const body = list.map(([q, a]) => `${q}\n${a || '—'}`).join('\n\n');
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Brief · ${name}`)}&body=${encodeURIComponent(body)}`;
    showDone();
    return;
  }

  const button = form.querySelector('.brief__submit');
  button.disabled = true;
  button.textContent = 'Enviando…';
  try {
    const payload = { access_key: profile.briefKey, subject: `Brief nuevo · ${name}`, from_name: 'Portfolio MEUI', replyto: new FormData(form).get('email') };
    list.forEach(([q, a]) => { payload[q] = a || '—'; });
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.message);
    showDone();
  } catch (err) {
    button.disabled = false;
    button.textContent = 'Enviar brief →';
    errorBox.innerHTML = `No se pudo enviar. Probá de nuevo o escribime a <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>.`;
    errorBox.hidden = false;
  }
});
