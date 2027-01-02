import { GAP, MENU_ROOM } from './menuPosition.constants';

// From the page's edges, for an absolutely positioned menu. Below the button,
// or above it near the bottom of the screen, where the menu wouldn't fit.
export function menuPosition(button: Element) {
  const { top, bottom, left, right } = button.getBoundingClientRect();
  const { clientWidth, clientHeight } = document.documentElement;
  // Short titles can put the button closer to the left edge than the menu is wide.
  const horizontal =
    right < clientWidth / 2 ? { left } : { right: clientWidth - right };

  return clientHeight - bottom < MENU_ROOM
    ? { ...horizontal, bottom: clientHeight - top - window.scrollY + GAP }
    : { ...horizontal, top: bottom + window.scrollY + GAP };
}
