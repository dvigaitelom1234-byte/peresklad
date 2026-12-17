export async function izmenitIzbrannoe(sobytie) {
  const forma = sobytie.target.closest('[data-izbr]');
  if (!forma) return;
  sobytie.preventDefault();
  const knopka = forma.querySelector('button');
  if (knopka.disabled) return;
  knopka.disabled = true;
  try {
    const otvet = await fetch(forma.action, {method: 'POST', body: new FormData(forma), headers: {Accept: 'application/json'}});
    if (!otvet.ok) throw new Error(String(otvet.status));
    const {vybrano, kolichestvo} = await otvet.json();
    forma.elements.vybrano.value = vybrano ? '0' : '1';
    knopka.classList.toggle('vybrano', vybrano);
    knopka.setAttribute('aria-pressed', String(vybrano));
    knopka.setAttribute('aria-label', vybrano ? knopka.dataset.vykl : knopka.dataset.vkl);
    document.querySelector('.izbr-ssylka').toggleAttribute('data-est-izbrannoe', kolichestvo > 0);
    if (!vybrano && new URL(location.href).searchParams.has('izbrannoe')) location.reload();
  } catch {
    const status = document.querySelector('#status');
    status.textContent = status.dataset.oshibka;
  } finally {
    knopka.disabled = false;
  }
}
