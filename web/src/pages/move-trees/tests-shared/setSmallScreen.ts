export function setSmallScreen(small: boolean) {
  window.matchMedia = (query) =>
    // as-reason: the app only reads matches.
    ({ matches: small && query.includes('width') }) as MediaQueryList;
}
