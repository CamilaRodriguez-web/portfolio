/* Arrastrar elementos con mouse o dedo (Pointer Events). */

/**
 * makeDraggable(el, { handle, area, onStart, onEnd, ignore })
 *  - handle: de dónde se agarra (por defecto el mismo elemento)
 *  - area:   contenedor que limita el movimiento
 *  - ignore: selector de cosas que no arrastran (por ej. botones)
 * Devuelve una función que dice si el último gesto fue un arrastre (para no confundirlo con un clic).
 */
export const makeDraggable = (el, { handle = el, area = el.parentElement, onStart, onEnd, ignore = 'button, a, input', margin = 40 } = {}) => {
  let start = null;
  let moved = false;

  handle.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || (ignore && e.target.closest(ignore) && e.target.closest(ignore) !== handle)) return;
    moved = false;
    start = { x: e.clientX, y: e.clientY, left: el.offsetLeft, top: el.offsetTop };
    handle.setPointerCapture(e.pointerId);
    onStart?.(e);
  });

  handle.addEventListener('pointermove', (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (!moved && Math.abs(dx) + Math.abs(dy) < 4) return;
    if (!moved) el.classList.add('is-dragging');
    moved = true;
    const maxX = area.clientWidth - margin;
    const maxY = area.clientHeight - margin;
    el.style.left = `${Math.min(maxX, Math.max(margin - el.offsetWidth, start.left + dx))}px`;
    el.style.top = `${Math.min(maxY, Math.max(34, start.top + dy))}px`;
  });

  const stop = () => {
    if (!start) return;
    start = null;
    el.classList.remove('is-dragging');
    onEnd?.(moved);
  };
  handle.addEventListener('pointerup', stop);
  handle.addEventListener('pointercancel', stop);

  return () => moved;
};
