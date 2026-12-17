import {obnovitSlaid} from './obnovit_slaid.js';
import {perelistnut} from './perelistnut.js';
import {nastroitAvtoprokrutku} from './nastroit_avtoprokrutku.js';
import {vyravnyatLentu} from './vyravnyat_lentu.js';
import {zamknutLentu} from './zamknut_lentu.js';

const karusel = document.querySelector('.karusel');
const lenta = karusel.querySelector('.lenta-razdelov');
const pult = karusel.querySelector('.pult-karuseli');
const slaidy = zamknutLentu(lenta);
const obnovit = () => obnovitSlaid(lenta, pult, slaidy);
const snyatTsel = () => { delete lenta.dataset.tsel; delete lenta.dataset.ochered; };
const vyravnyat = () => vyravnyatLentu(lenta, snyatTsel);

vyravnyat();
new ResizeObserver(vyravnyat).observe(lenta);
obnovit();
pult.hidden = false;
karusel.dataset.gotova = '';
nastroitAvtoprokrutku(karusel, lenta);
pult.addEventListener('click', sobytie => {
  const knopka = sobytie.target.closest('[data-shag]');
  if (knopka) perelistnut(lenta, Number(knopka.dataset.shag));
});
karusel.addEventListener('keydown', sobytie => {
  if (sobytie.altKey || sobytie.ctrlKey || sobytie.metaKey || !['ArrowLeft', 'ArrowRight'].includes(sobytie.key)) return;
  sobytie.preventDefault();
  perelistnut(lenta, sobytie.key === 'ArrowLeft' ? -1 : 1);
});
lenta.addEventListener('scroll', obnovit, {passive: true});
lenta.addEventListener('pointerdown', snyatTsel, {passive: true});
lenta.addEventListener('wheel', snyatTsel, {passive: true});
