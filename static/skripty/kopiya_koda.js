import './vvod_koda.js';
import {skopirovatKod} from './skopirovat_kod.js';

const forma = document.querySelector('[data-kopiya]');
const status = document.getElementById('status-kopii');
const metka = location.hash.slice(1);
window.addEventListener('hashchange', () => location.reload());
let soobshchenie = forma.dataset.oshibka;
if (metka) {
  history.replaceState(null, '', location.pathname + location.search);
  status.textContent = forma.dataset.zagruzka;
  try {
    const dannye = new URLSearchParams({metka, zashchita: forma.elements.zashchita.value});
    const otvet = await fetch(forma.action, {method: 'POST', body: dannye, cache: 'no-store'});
    if (otvet.ok) {
      const {kod} = await otvet.json();
      forma.elements.kod.value = kod;
      forma.elements.kod.dispatchEvent(new Event('input'));
      forma.addEventListener('submit', sobytie => {
        sobytie.preventDefault();
        skopirovatKod(forma, status);
      });
      forma.hidden = false;
      soobshchenie = forma.dataset.gotovo;
    }
  } catch {
    soobshchenie = forma.dataset.sboi;
  }
}
status.textContent = soobshchenie;
