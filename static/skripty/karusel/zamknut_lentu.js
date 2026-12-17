export function zamknutLentu(lenta) {
  const slaidy = [...lenta.children];
  for (const [ishodnyi, mesto] of [[slaidy.at(-1), 'afterbegin'], [slaidy[0], 'beforeend']]) {
    const kopiya = ishodnyi.cloneNode(true);
    kopiya.dataset.kopiya = '';
    kopiya.inert = true;
    kopiya.setAttribute('aria-hidden', 'true');
    lenta.insertAdjacentElement(mesto, kopiya);
  }
  return slaidy;
}
