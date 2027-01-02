import '@testing-library/jest-dom/vitest';
import { fakeCloudflare } from './fakeCloudflare';

Element.prototype.scrollIntoView = () => {};

Object.defineProperty(window, 'IntersectionObserver', {
  value: class {
    observe() {}
    disconnect() {}
  },
  configurable: true,
  writable: true,
});

HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
  this.querySelector<HTMLElement>('button, input')?.focus();
};
HTMLDialogElement.prototype.close = function () {
  this.open = false;
  this.dispatchEvent(new Event('close'));
};

window.matchMedia = () =>
  // as-reason: the app only reads matches.
  ({ matches: false }) as MediaQueryList;

Object.defineProperty(document, 'fonts', { value: new EventTarget() });

window.turnstile = fakeCloudflare.turnstile;
