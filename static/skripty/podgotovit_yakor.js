export function podgotovitYakor(sobytie) {
  if (sobytie.defaultPrevented || !sobytie.target.closest?.('a[href^="#"]')) return;
  const klassy = document.documentElement.classList;
  const klass = 'perehod-po-yakoryu';
  klassy.add(klass);
  setTimeout(() => klassy.remove(klass));
}
