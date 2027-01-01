import { GHOST_FADE_MS } from './fadeOut.constants';

export function fadeOut(ghost: HTMLElement) {
  ghost
    .animate([{ opacity: 0 }], { duration: GHOST_FADE_MS })
    .finished.then(() => ghost.remove());
}
