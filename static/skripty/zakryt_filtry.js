export function zakrytFiltry(sobytie) {
  const filtry = document.querySelector('.filtry[open]');
  if (filtry && !filtry.contains(sobytie.target)) filtry.open = false;
}
