import {perelistnut} from './perelistnut.js';

export function obnovitSlaid(lenta, pult, slaidy) {
  const shirina = slaidy[0].getBoundingClientRect().width;
  if (!shirina || Math.abs(shirina - lenta.getBoundingClientRect().width) > 1) return;
  const kadr = Math.max(0, Math.min(slaidy.length + 1, Math.round(lenta.scrollLeft / shirina)));
  const nomer = (kadr + slaidy.length - 1) % slaidy.length;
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
  if (Math.abs(lenta.scrollLeft - kadr * shirina) > 1) return;
  if (kadr !== nomer + 1) lenta.scrollTo({left: (nomer + 1) * shirina, behavior: 'instant'});
  if (Number(lenta.dataset.tsel) !== kadr) return;
  delete lenta.dataset.tsel;
  const ochered = Number(lenta.dataset.ochered || 0);
  if (ochered) {
    const shag = Math.sign(ochered);
    lenta.dataset.ochered = String(ochered - shag);
    perelistnut(lenta, shag);
  }
}
