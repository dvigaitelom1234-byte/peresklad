export function perelistnut(lenta, shag) {
  if (lenta.dataset.tsel !== undefined) {
    lenta.dataset.ochered = String(Number(lenta.dataset.ochered || 0) + shag);
    return;
  }
  const shirina = lenta.firstElementChild.getBoundingClientRect().width;
  if (!shirina) return;
  const kadr = Number(lenta.dataset.aktivnyi) + 1 + shag;
  lenta.dataset.tsel = String(kadr);
  const plavno = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  lenta.scrollTo({left: shirina * kadr, behavior: plavno ? 'smooth' : 'instant'});
}
