const GAP = 4;
const MENU_ROOM = 190;

export function menuPosition(button: Element) {
  const { top, bottom, left, right } = button.getBoundingClientRect();
  const { clientWidth, clientHeight } = document.documentElement;
  const horizontal =
    right < clientWidth / 2 ? { left } : { right: clientWidth - right };

  return clientHeight - bottom < MENU_ROOM
    ? { ...horizontal, bottom: clientHeight - top - window.scrollY + GAP }
    : { ...horizontal, top: bottom + window.scrollY + GAP };
}
