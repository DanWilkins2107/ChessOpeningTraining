const GAP = 4;
// Enough for the longest menu: a folder's, with four items on touch.
const MENU_ROOM = 190;
// With the training switches.
const SETTINGS_ROOM = 270;
const SETTINGS_WIDTH = 282;

// From the page's edges, for an absolutely positioned menu. Below the button,
// or above it near the bottom of the screen, where the menu wouldn't fit.
export function menuPosition(button: Element, hasSettings = false) {
  const { top, bottom, left, right } = button.getBoundingClientRect();
  const { clientWidth, clientHeight } = document.documentElement;
  // Short titles can put the button closer to the left edge than the menu is wide.
  const opensRight = right < clientWidth / 2;
  // The wider menu is kept inside a phone's screen.
  const furthest = hasSettings ? clientWidth - SETTINGS_WIDTH - 8 : Infinity;
  const horizontal = opensRight
    ? { left: Math.min(left, furthest) }
    : { right: Math.min(clientWidth - right, furthest) };

  return clientHeight - bottom < (hasSettings ? SETTINGS_ROOM : MENU_ROOM)
    ? { ...horizontal, bottom: clientHeight - top - window.scrollY + GAP }
    : { ...horizontal, top: bottom + window.scrollY + GAP };
}
