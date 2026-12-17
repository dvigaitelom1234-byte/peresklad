export function zamknutLentu(lenta, zapas) {
  const slaidy = [...lenta.children];
  for (let indeks = 0; indeks < zapas; indeks++) {
    const para = [[slaidy.at(-1 - indeks), 'afterbegin'], [slaidy[indeks], 'beforeend']];
    for (const [slaid, mesto] of para) {
      const kopiya = slaid.cloneNode(true);
      kopiya.dataset.kopiya = '';
      kopiya.inert = true;
      kopiya.setAttribute('aria-hidden', 'true');
      lenta.insertAdjacentElement(mesto, kopiya);
    }
  }
  return slaidy;
}
