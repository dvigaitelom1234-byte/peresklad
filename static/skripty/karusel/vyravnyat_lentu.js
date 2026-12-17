export function vyravnyatLentu(lenta, snyatTsel) {
  const shirina = lenta.getBoundingClientRect().width;
  if (!shirina || parseFloat(lenta.style.gridAutoColumns) === shirina) return;
  const kadr = Number(lenta.dataset.aktivnyi || 0) + 1;
  snyatTsel();
  lenta.style.gridAutoColumns = shirina + 'px';
  lenta.scrollTo({left: kadr * shirina, behavior: 'instant'});
}
