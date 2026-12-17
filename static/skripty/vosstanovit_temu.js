{
  const klyuch = document.currentScript.dataset.klyuch + '=';
  const zapis = document.cookie.split(/;\s*/).find(chast => chast.startsWith(klyuch));
  const tema = zapis?.slice(klyuch.length);
  if (tema === 'dark' || tema === 'light') document.documentElement.dataset.tema = tema;
}
