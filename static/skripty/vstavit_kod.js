export function vstavitKod(sobytie) {
  const pole = sobytie.currentTarget;
  if (pole.readOnly || !sobytie.clipboardData) return;
  sobytie.preventDefault();
  const tsifry = sobytie.clipboardData.getData('text/plain').replace(/\D/g, '');
  if (tsifry.length === pole.maxLength) {
    pole.setRangeText(tsifry, 0, pole.value.length, 'end');
  } else {
    const mesto = pole.maxLength - pole.value.length + pole.selectionEnd - pole.selectionStart;
    if (!tsifry || mesto <= 0) return;
    pole.setRangeText(tsifry.slice(0, mesto), pole.selectionStart, pole.selectionEnd, 'end');
  }
  pole.dispatchEvent(new Event('input', {bubbles: true}));
}
