export function perelistnut(sostoyanie, shag) {
  const {lenta, shirina, dvizhenie, zapas} = sostoyanie;
  if (!shirina) return;
  if (sostoyanie.tsel !== null) {
    sostoyanie.ochered += shag;
    return;
  }
  let kadr = Math.round(lenta.scrollLeft / shirina);
  if (!lenta.children[kadr + shag]) {
    kadr = Number(lenta.dataset.aktivnyi) + zapas;
    lenta.scrollTo({left: kadr * shirina, behavior: 'instant'});
  }
  sostoyanie.tsel = (kadr + shag) * shirina;
  lenta.scrollTo({left: sostoyanie.tsel, behavior: dvizhenie.matches ? 'instant' : 'smooth'});
  sostoyanie.dozhdatsya();
}
