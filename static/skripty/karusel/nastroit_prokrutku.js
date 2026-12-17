import {obnovitSlaid} from './obnovit_slaid.js?v=22f482e737';
import {vyravnyatLentu} from './vyravnyat_lentu.js?v=22f482e737';
import {zavershitProkrutku} from './zavershit_prokrutku.js?v=22f482e737';

export function nastroitProkrutku(sostoyanie) {
  const {lenta, pauza} = sostoyanie;
  const vyravnyat = () => vyravnyatLentu(sostoyanie);
  const zavershit = () => zavershitProkrutku(sostoyanie);
  sostoyanie.dozhdatsya = () => {
    clearTimeout(sostoyanie.ostanovka);
    sostoyanie.ostanovka = setTimeout(zavershit, pauza);
  };
  for (const tip of ['pointerdown', 'touchstart', 'wheel']) {
    lenta.addEventListener(tip, () => {
      sostoyanie.tsel = null;
      sostoyanie.ochered = 0;
    }, {passive: true});
  }
  lenta.addEventListener('scroll', () => {
    obnovitSlaid(sostoyanie);
    sostoyanie.dozhdatsya();
  }, {passive: true});
  lenta.addEventListener('scrollend', () => {
    if (sostoyanie.tsel === null || Math.abs(lenta.scrollLeft - sostoyanie.tsel) <= 1) zavershit();
  });
  vyravnyat();
  new ResizeObserver(vyravnyat).observe(lenta);
}
