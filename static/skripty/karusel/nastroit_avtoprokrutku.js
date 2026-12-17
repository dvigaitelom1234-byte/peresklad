import {obnovitAvtoprokrutku} from './obnovit_avtoprokrutku.js?v=22f482e737';

export function nastroitAvtoprokrutku(sostoyanie) {
  const {karusel, lenta} = sostoyanie;
  const obnovit = () => obnovitAvtoprokrutku(sostoyanie);
  for (const sobytie of ['click', 'keydown', 'focusin', 'wheel', 'pointerenter', 'pointerleave']) karusel.addEventListener(sobytie, obnovit, {passive: true});
  karusel.addEventListener('focusout', () => queueMicrotask(obnovit));
  for (const sobytie of ['touchstart', 'touchend', 'touchcancel']) {
    lenta.addEventListener(sobytie, deistvie => {
      sostoyanie.kasanie = deistvie.touches.length > 0;
      if (!sostoyanie.kasanie) sostoyanie.dozhdatsya();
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
