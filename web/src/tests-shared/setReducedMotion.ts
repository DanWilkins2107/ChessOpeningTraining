export function setReducedMotion(reduced: boolean) {
  window.matchMedia = (query) =>
    // as-reason: the app only reads matches.
    ({ matches: reduced && query.includes('reduce') }) as MediaQueryList;
}
