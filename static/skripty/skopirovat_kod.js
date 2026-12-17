export async function skopirovatKod(forma, status) {
  const pole = forma.elements.kod;
  try {
    await navigator.clipboard.writeText(pole.value);
    status.textContent = forma.dataset.uspeh;
  } catch {
    pole.closest('[data-pole-koda]').classList.remove('s-yacheikami');
    pole.focus();
    pole.select();
    status.textContent = forma.dataset.vydeleno;
  }
}
