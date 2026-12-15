/* Dirección propia de cada caso: meui.design/#smart-lab
   - Abrir un caso agrega una entrada al historial, así el botón Atrás lo cierra.
   - Pasar al siguiente caso reemplaza la entrada (Atrás sigue cerrando).
   - Si alguien entra con el link, el caso se abre directo. */

let valid = new Set();
const listeners = new Set();
let pushed = false; // true si el caso abierto lo abrimos nosotros (hay a dónde volver)
let last; // último id avisado, para no repetir

const fromHash = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  return valid.has(id) ? id : null;
};

const emit = (force = false) => {
  const id = fromHash();
  if (!force && id === last) return;
  last = id;
  listeners.forEach((fn) => fn(id));
};

export const route = {
  /** Ids que tienen caso. Se llama una vez al arrancar. */
  init(ids) {
    valid = new Set(ids);
    window.addEventListener('popstate', () => { pushed = false; emit(); });
    window.addEventListener('hashchange', () => emit());
  },
  current: fromHash,
  open(id) {
    if (!valid.has(id) || fromHash() === id) return;
    if (fromHash()) history.replaceState(null, '', `#${id}`);
    else { history.pushState(null, '', `#${id}`); pushed = true; }
    emit();
  },
  close() {
    if (!fromHash()) return;
    if (pushed) { pushed = false; history.back(); return; } // popstate avisa
    history.replaceState(null, '', location.pathname + location.search);
    emit();
  },
  /** fn(id | null) se llama cada vez que se abre, cambia o se cierra un caso. */
  onChange(fn) { listeners.add(fn); },
  /** Vuelve a avisar el estado actual (por ejemplo, al pasar de escritorio a mobile). */
  refresh() { emit(true); }
};
