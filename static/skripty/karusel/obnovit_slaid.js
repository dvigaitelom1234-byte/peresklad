export function obnovitSlaid(sostoyanie) {
  const {lenta, pult, slaidy, shirina, zapas} = sostoyanie;
  if (!shirina || Math.abs(shirina - lenta.getBoundingClientRect().width) > 1) return;
  const kadr = Math.max(0, Math.min(lenta.children.length - 1, Math.round(lenta.scrollLeft / shirina)));
  const nomer = (kadr + slaidy.length - zapas) % slaidy.length;
  if ((kadr === 0 || kadr === lenta.children.length - 1) && Math.abs(lenta.scrollLeft - kadr * shirina) <= 1) {
    lenta.scrollTo({left: (nomer + zapas) * shirina, behavior: 'instant'});
  }
  if (lenta.dataset.aktivnyi !== String(nomer)) {
    const aktivnyi = slaidy[nomer];
    if (lenta.contains(document.activeElement) && !aktivnyi.contains(document.activeElement)) lenta.focus({preventScroll: true});
    const tochki = pult.querySelector('.tochki-slaidov').children;
    for (const [indeks, slaid] of slaidy.entries()) {
      slaid.inert = slaid !== aktivnyi;
      tochki[indeks].toggleAttribute('data-aktivna', slaid === aktivnyi);
    }
    pult.querySelector('[role="status"]').textContent = aktivnyi.getAttribute('aria-label');
    lenta.dataset.aktivnyi = String(nomer);
  }
  return nomer;
}
