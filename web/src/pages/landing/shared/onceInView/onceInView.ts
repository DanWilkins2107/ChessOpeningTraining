import { MIN_SHARE_ON_SCREEN } from './onceInView.constants';

// Calls back the first time the element is well on screen. Returns a function
// that stops watching for it.
export function onceInView(element: HTMLElement, onInView: () => void) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (
        !entries.some((entry) => entry.intersectionRatio >= MIN_SHARE_ON_SCREEN)
      )
        return;
      observer.disconnect();
      onInView();
    },
    { threshold: MIN_SHARE_ON_SCREEN },
  );
  observer.observe(element);
  return () => observer.disconnect();
}
