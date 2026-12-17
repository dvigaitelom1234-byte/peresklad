import {perelistnut} from './perelistnut.js';

export function obnovitAvtoprokrutku(karusel, lenta, sostoyanie) {
  clearInterval(sostoyanie.taimer);
  const navedenie = matchMedia('(hover: hover)').matches && karusel.matches(':hover');
  const fokus = document.activeElement;
  const chitaet = navedenie || lenta.contains(fokus) || (karusel.contains(fokus) && fokus.matches(':focus-visible'));
  const listat = sostoyanie.vidna && !document.hidden && !sostoyanie.dvizhenie.matches && !sostoyanie.kasanie && !chitaet;
  karusel.querySelector('[role="status"]').setAttribute('aria-live', listat ? 'off' : 'polite');
  if (listat) {
    sostoyanie.taimer = setInterval(() => {
      if (lenta.dataset.tsel === undefined) perelistnut(lenta, 1);
    }, Number(karusel.dataset.interval));
  }
}
