import '@testing-library/jest-dom/vitest';
import { fakeCloudflare } from './fakeCloudflare';

// jsdom doesn't lay pages out, so it has no scrollIntoView.
Element.prototype.scrollIntoView = () => {};

// Nor can it tell what's on screen.
Object.defineProperty(window, 'IntersectionObserver', {
  value: class {
    observe() {}
    disconnect() {}
  },
  configurable: true,
  writable: true,
});

// jsdom has no modal dialogs. Browsers focus the first control on opening one.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
  this.querySelector<HTMLElement>('button, input')?.focus();
};
HTMLDialogElement.prototype.close = function () {
  this.open = false;
  this.dispatchEvent(new Event('close'));
};

// jsdom has no media queries.
window.matchMedia = () =>
  // as-reason: the app only reads matches.
  ({ matches: false }) as MediaQueryList;

// jsdom loads no fonts, so it has no document.fonts.
Object.defineProperty(document, 'fonts', { value: new EventTarget() });

// jsdom loads no scripts, so Cloudflare's captcha never arrives.
window.turnstile = fakeCloudflare.turnstile;

// jsdom has no Web Locks. This one runs every request in turn.
let lastLockRequest: Promise<unknown> = Promise.resolve();
Object.defineProperty(navigator, 'locks', {
  value: {
    request: (_name: string, callback: () => Promise<unknown>) => {
      const lockRequest = lastLockRequest.then(callback);
      lastLockRequest = lockRequest.catch(() => {});
      return lockRequest;
    },
  },
});
