export function smenitTemu(sobytie) {
  const koren = document.documentElement;
  const temnaya = koren.dataset.tema ? koren.dataset.tema === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  const tema = temnaya ? 'light' : 'dark';
  const {temaKlyuch, srok} = sobytie.currentTarget.dataset;
  koren.dataset.tema = tema;
  document.cookie = temaKlyuch + '=' + tema + '; Path=/; Max-Age=' + srok + '; SameSite=Lax';
}
