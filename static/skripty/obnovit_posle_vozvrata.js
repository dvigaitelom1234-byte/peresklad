export function obnovitPosleVozvrata(sobytie) {
  if (sobytie.persisted) location.reload();
}

window.addEventListener('pageshow', obnovitPosleVozvrata);
