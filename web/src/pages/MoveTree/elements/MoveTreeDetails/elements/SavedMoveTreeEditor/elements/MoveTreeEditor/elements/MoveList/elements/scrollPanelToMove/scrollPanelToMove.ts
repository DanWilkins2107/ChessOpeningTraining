// Scrolls only the tab panel the moves are in. scrollIntoView would scroll the
// page too, taking the board with it.
export function scrollPanelToMove(move: Element) {
  const panel = move.closest('[role="tabpanel"]');
  if (!panel) return;
  const moveRect = move.getBoundingClientRect();
  const panelRect = panel.getBoundingClientRect();
  const clearance = parseFloat(getComputedStyle(move).scrollMarginTop) || 0;
  const above = panelRect.top + clearance - moveRect.top;
  const below = moveRect.bottom - panelRect.bottom;
  if (above > 0) panel.scrollTop -= above;
  else if (below > 0) panel.scrollTop += below;
}
