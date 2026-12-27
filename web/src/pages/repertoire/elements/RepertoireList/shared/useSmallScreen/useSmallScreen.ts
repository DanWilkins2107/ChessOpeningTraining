import { useSyncExternalStore } from 'react';

// The same width at which Modal becomes a bottom sheet.
const query = matchMedia('(width <= 600px)');

function subscribe(onChange: () => void) {
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

// Prototype only: ?create=inline keeps the inline row, to compare the two.
const forceInline = new URLSearchParams(location.search).has('create');

export function useSmallScreen() {
  return useSyncExternalStore(subscribe, () => query.matches) && !forceInline;
}
