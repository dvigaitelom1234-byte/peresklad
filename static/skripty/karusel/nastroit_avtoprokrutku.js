import {obnovitAvtoprokrutku} from './obnovit_avtoprokrutku.js';

export function nastroitAvtoprokrutku(karusel, lenta) {
  const sostoyanie = {dvizhenie: matchMedia('(prefers-reduced-motion: reduce)'), vidna: false, kasanie: false, taimer: null};
  const obnovit = () => obnovitAvtoprokrutku(karusel, lenta, sostoyanie);
  for (const sobytie of ['click', 'keydown', 'focusin', 'wheel', 'pointerenter', 'pointerleave']) karusel.addEventListener(sobytie, obnovit, {passive: true});
  karusel.addEventListener('focusout', () => queueMicrotask(obnovit));
  for (const sobytie of ['touchstart', 'touchend', 'touchcancel']) {
    lenta.addEventListener(sobytie, deistvie => {
      sostoyanie.kasanie = deistvie.touches.length > 0;
      obnovit();
    }, {passive: true});
  }
  document.addEventListener('visibilitychange', obnovit);
  sostoyanie.dvizhenie.addEventListener('change', obnovit);
  new IntersectionObserver(([zapis]) => {
    sostoyanie.vidna = zapis.isIntersecting;
    obnovit();
  }).observe(karusel);
  obnovit();
}
