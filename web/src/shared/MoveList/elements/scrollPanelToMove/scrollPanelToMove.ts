// Scrolls only the panel the moves are in. scrollIntoView would scroll the
// page too, taking the board with it.
export function scrollPanelToMove(move: Element) {
  const panel = move.closest('[role="tabpanel"], [role="region"]');
  if (!panel) return;
  const moveRect = move.getBoundingClientRect();
  const panelRect = panel.getBoundingClientRect();
  const clearance = parseFloat(getComputedStyle(move).scrollMarginTop) || 0;
  const distanceHiddenAbove = panelRect.top + clearance - moveRect.top;
  const distanceHiddenBelow = moveRect.bottom - panelRect.bottom;
  if (distanceHiddenAbove > 0) panel.scrollTop -= distanceHiddenAbove;
  else if (distanceHiddenBelow > 0) panel.scrollTop += distanceHiddenBelow;
}
