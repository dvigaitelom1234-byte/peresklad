import {obnovitSlaid} from './obnovit_slaid.js?v=22f482e737';
import {perelistnut} from './perelistnut.js?v=22f482e737';

export function zavershitProkrutku(sostoyanie) {
  const {lenta, shirina, zapas, ochered} = sostoyanie;
  clearTimeout(sostoyanie.ostanovka);
  sostoyanie.ostanovka = null;
  if (sostoyanie.kasanie) return;
  sostoyanie.tsel = null;
  const nomer = obnovitSlaid(sostoyanie);
  if (nomer === undefined) return;
  const left = (nomer + zapas) * shirina;
  if (Math.abs(lenta.scrollLeft - left) > 1) lenta.scrollTo({left, behavior: 'instant'});
  if (ochered) {
    const shag = Math.sign(ochered);
    sostoyanie.ochered -= shag;
    perelistnut(sostoyanie, shag);
  }
}
