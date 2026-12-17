import {izmenitIzbrannoe} from './izmenit_izbrannoe.js';
import {izmeritShapku} from './izmerit_shapku.js';
import {obnovitShapku} from './obnovit_shapku.js';
import {proveritDiapazon} from './proverit_diapazon.js';
import {obrabotatKlavishu} from './obrabotat_klavishu.js';
import {podgotovitYakor} from './podgotovit_yakor.js';
import {zakrytFiltry} from './zakryt_filtry.js';
import {smenitTemu} from './smenit_temu.js';

const shapka = document.querySelector('.shapka');
const porog = Number(shapka.dataset.porogProkrutki);
new ResizeObserver(izmeritShapku).observe(shapka, {box: 'border-box'});
window.addEventListener('scroll', () => obnovitShapku(shapka, porog), {passive: true});
document.addEventListener('submit', izmenitIzbrannoe);
document.addEventListener('input', proveritDiapazon);
document.addEventListener('keydown', obrabotatKlavishu);
document.addEventListener('click', zakrytFiltry);
document.addEventListener('click', podgotovitYakor);
document.querySelector('[data-tema-klyuch]').addEventListener('click', smenitTemu);
