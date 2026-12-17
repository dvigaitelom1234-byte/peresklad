import {perelistnut} from './perelistnut.js?v=22f482e737';
import {nastroitAvtoprokrutku} from './nastroit_avtoprokrutku.js?v=22f482e737';
import {nastroitProkrutku} from './nastroit_prokrutku.js?v=22f482e737';
import {zamknutLentu} from './zamknut_lentu.js?v=22f482e737';

const karusel = document.querySelector('.karusel');
const lenta = karusel.querySelector('.lenta-razdelov');
const pult = karusel.querySelector('.pult-karuseli');
const zapas = Math.min(lenta.children.length, Number(karusel.dataset.zapas));
const slaidy = zamknutLentu(lenta, zapas);
const sostoyanie = {
  karusel, lenta, pult, slaidy, zapas, tsel: null, ochered: 0, kasanie: false,
  dvizhenie: matchMedia('(prefers-reduced-motion: reduce)'), pauza: Number(karusel.dataset.pauza)
};

nastroitProkrutku(sostoyanie);
pult.hidden = false;
karusel.dataset.gotova = '';
nastroitAvtoprokrutku(sostoyanie);
pult.addEventListener('click', sobytie => {
  const knopka = sobytie.target.closest('[data-shag]');
  if (knopka) perelistnut(sostoyanie, Number(knopka.dataset.shag));
});
karusel.addEventListener('keydown', sobytie => {
  if (sobytie.altKey || sobytie.ctrlKey || sobytie.metaKey || !['ArrowLeft', 'ArrowRight'].includes(sobytie.key)) return;
  sobytie.preventDefault();
  perelistnut(sostoyanie, sobytie.key === 'ArrowLeft' ? -1 : 1);
});
