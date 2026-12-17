export function obrabotatKlavishu(sobytie) {
  if (sobytie.key === 'Escape') {
    const filtry = document.querySelector('.filtry[open]');
    if (filtry) {
      filtry.open = false;
      filtry.querySelector('summary').focus();
    }
  }
  if (sobytie.key !== '/' || sobytie.metaKey || sobytie.ctrlKey || sobytie.altKey) return;
  if (sobytie.target.closest('input, textarea, select, [contenteditable=true]')) return;
  sobytie.preventDefault();
  document.querySelector('#poisk').focus({preventScroll: true});
}
