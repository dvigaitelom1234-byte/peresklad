import {obnovitSlaid} from './obnovit_slaid.js?v=22f482e737';

export function vyravnyatLentu(sostoyanie) {
  const {lenta, zapas} = sostoyanie;
  const shirina = lenta.getBoundingClientRect().width;
  if (!shirina || sostoyanie.shirina === shirina) return;
  const kadr = Number(lenta.dataset.aktivnyi || 0) + zapas;
  sostoyanie.tsel = null;
  sostoyanie.ochered = 0;
  sostoyanie.shirina = shirina;
  lenta.style.gridAutoColumns = shirina + 'px';
  lenta.scrollTo({left: kadr * shirina, behavior: 'instant'});
  obnovitSlaid(sostoyanie);
}
