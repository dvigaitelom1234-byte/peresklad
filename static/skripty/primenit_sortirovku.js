document.addEventListener('change', sobytie => {
  if (sobytie.target.matches('[data-sort]')) {
    HTMLFormElement.prototype.requestSubmit.call(sobytie.target.form);
  }
});
