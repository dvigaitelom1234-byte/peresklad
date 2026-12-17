export function obnovitYacheiki(pole, yacheiki) {
  const tsifry = pole.value.replace(/\D/g, '').slice(0, pole.maxLength);
  if (tsifry !== pole.value) {
    const pozitsiya = pole.value.slice(0, pole.selectionStart).replace(/\D/g, '').length;
    pole.value = tsifry;
    pole.setSelectionRange(pozitsiya, pozitsiya);
  }
  const nachalo = Math.min(pole.selectionStart, yacheiki.length - 1);
  const konets = Math.max(nachalo + 1, pole.selectionEnd);
  yacheiki.forEach((yacheika, nomer) => {
    yacheika.textContent = tsifry[nomer] || '';
    yacheika.classList.toggle('tekushchaya', document.activeElement === pole && nomer >= nachalo && nomer < konets);
  });
}
