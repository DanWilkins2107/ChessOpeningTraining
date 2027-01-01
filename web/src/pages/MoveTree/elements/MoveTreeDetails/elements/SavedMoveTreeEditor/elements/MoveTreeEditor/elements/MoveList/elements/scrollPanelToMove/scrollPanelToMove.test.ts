// @vitest-environment jsdom
import { expect, it, vi } from 'vitest';
import { scrollPanelToMove } from './scrollPanelToMove';

// A panel on screen from 100 to 500, already scrolled by 200, holding a move
// 20 tall that must stay 50 clear of the panel's top.
const scrollTopAfter = (moveTop: number) => {
  const panel = document.createElement('div');
  panel.setAttribute('role', 'tabpanel');
  const move = document.createElement('button');
  panel.append(move);
  panel.scrollTop = 200;
  panel.getBoundingClientRect = () => new DOMRect(0, 100, 300, 400);
  move.getBoundingClientRect = () => new DOMRect(0, moveTop, 50, 20);
  // mock-reason: jsdom doesn't know scroll-margin-top.
  vi.spyOn(window, 'getComputedStyle').mockReturnValue(
    // as-reason: only the margin is read.
    { scrollMarginTop: '50px' } as CSSStyleDeclaration,
  );

  scrollPanelToMove(move);

  return panel.scrollTop;
};

it.each([
  ['stays put for a move just clear of the top', 150, 200],
  ['stays put for a move just inside the bottom', 480, 200],
  ['scrolls up to a move without enough clearance', 140, 190],
  ['scrolls down to a move past the bottom', 510, 230],
])('%s', (_, moveTop, expected) => {
  expect(scrollTopAfter(moveTop)).toBe(expected);
});

it('does nothing outside a panel', () => {
  expect(() =>
    scrollPanelToMove(document.createElement('button')),
  ).not.toThrow();
});
