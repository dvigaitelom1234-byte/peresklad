import {obnovitYacheiki} from './obnovit_yacheiki.js';
import {vstavitKod} from './vstavit_kod.js';

const gruppa = document.querySelector('[data-pole-koda]');
const pole = gruppa.querySelector('input');
const yacheiki = [...gruppa.querySelector('.yacheiki-koda').children];
const obnovit = () => obnovitYacheiki(pole, yacheiki);
gruppa.classList.add('s-yacheikami');
for (const sobytie of ['input', 'focus', 'blur', 'select', 'keyup']) pole.addEventListener(sobytie, obnovit);
document.addEventListener('selectionchange', obnovit);
pole.addEventListener('paste', vstavitKod);
pole.addEventListener('click', sobytie => {
  if (!sobytie.detail || pole.readOnly) return;
  const indeks = yacheiki.findIndex(yacheika => sobytie.clientX <= yacheika.getBoundingClientRect().right);
  const nachalo = indeks < 0 ? pole.value.length : Math.min(indeks, pole.value.length);
  pole.setSelectionRange(nachalo, Math.min(nachalo + 1, pole.value.length));
  obnovit();
});
obnovit();
