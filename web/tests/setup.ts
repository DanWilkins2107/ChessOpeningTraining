import '@testing-library/jest-dom/vitest';

// jsdom doesn't lay pages out, so it has no scrollIntoView.
Element.prototype.scrollIntoView = () => {};

// jsdom has no modal dialogs. Browsers focus the first control on opening one.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
  this.querySelector<HTMLElement>('button, input')?.focus();
};
HTMLDialogElement.prototype.close = function () {
  this.open = false;
  this.dispatchEvent(new Event('close'));
};

// jsdom loads no fonts, so it has no document.fonts.
Object.defineProperty(document, 'fonts', { value: new EventTarget() });
