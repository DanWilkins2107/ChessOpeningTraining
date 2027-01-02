export const isTextField = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.closest('[contenteditable]:not([contenteditable="false"])') !==
    null ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
