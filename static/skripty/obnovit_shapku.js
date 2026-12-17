let opora = window.scrollY;

export function obnovitShapku(shapka, porog) {
  const koren = document.documentElement;
  const niz = koren.scrollHeight - koren.clientHeight;
  const pozitsiya = Math.max(0, Math.min(window.scrollY, niz));
  if (pozitsiya <= shapka.offsetHeight) {
    shapka.classList.remove('skryta');
    opora = pozitsiya;
    return;
  }
  const skryta = shapka.classList.contains('skryta');
  opora = skryta ? Math.max(opora, pozitsiya) : Math.min(opora, pozitsiya);
  if (Math.abs(pozitsiya - opora) < porog) return;
  shapka.classList.toggle('skryta', !skryta);
  opora = pozitsiya;
}
