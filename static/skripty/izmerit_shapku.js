export function izmeritShapku([zapis]) {
  const vysota = zapis.target.offsetHeight;
  document.documentElement.style.setProperty('--vysota-shapki', vysota + 'px');
}
