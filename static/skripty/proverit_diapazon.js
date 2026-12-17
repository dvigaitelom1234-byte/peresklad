export function proveritDiapazon(sobytie) {
  const forma = sobytie.target.closest('[data-diapazon]');
  if (!forma) return;
  const ot = forma.elements.ot.valueAsNumber;
  const doTseny = forma.elements.do;
  doTseny.setCustomValidity(ot > doTseny.valueAsNumber ? forma.dataset.diapazon : '');
}
