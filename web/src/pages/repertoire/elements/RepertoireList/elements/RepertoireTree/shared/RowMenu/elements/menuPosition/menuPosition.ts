const GAP = 4;
// Enough for the longest menu: a folder's, with four items on touch.
const MENU_ROOM = 190;

// From the page's edges, for an absolutely positioned menu. Below the button,
// or above it near the bottom of the screen, where the menu wouldn't fit.
export function menuPosition(button: Element) {
  const { top, bottom, right } = button.getBoundingClientRect();
  const { clientWidth, clientHeight } = document.documentElement;
  const alignRight = { right: clientWidth - right };

  return clientHeight - bottom < MENU_ROOM
    ? { ...alignRight, bottom: clientHeight - top - window.scrollY + GAP }
    : { ...alignRight, top: bottom + window.scrollY + GAP };
}
