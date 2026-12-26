import '@testing-library/jest-dom/vitest';

// jsdom doesn't lay pages out, so it has no scrollIntoView.
Element.prototype.scrollIntoView = () => {};

// jsdom has no modal dialogs. Browsers focus the first button on opening one.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
  this.querySelector('button')?.focus();
};

// jsdom loads no fonts, so it has no document.fonts.
Object.defineProperty(document, 'fonts', { value: new EventTarget() });
