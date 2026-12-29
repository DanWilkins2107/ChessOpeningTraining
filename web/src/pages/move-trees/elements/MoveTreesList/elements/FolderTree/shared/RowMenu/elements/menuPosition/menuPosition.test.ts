// @vitest-environment jsdom
import { expect, it } from 'vitest';
import { menuPosition } from './menuPosition';

function buttonAt(top: number) {
  // jsdom has no layout, so this gives it a 400 by 800 screen, scrolled 100
  // down.
  Object.defineProperties(document.documentElement, {
    clientWidth: { configurable: true, value: 400 },
    clientHeight: { configurable: true, value: 800 },
  });
  window.scrollY = 100;
  const button = document.createElement('button');
  button.getBoundingClientRect = () => new DOMRect(300, top, 32, 32);
  return button;
}

it('opens below a button with just enough room under it', () => {
  // Given a button 190 above the bottom of the screen
  const button = buttonAt(578);

  // When its menu is placed
  const position = menuPosition(button);

  // Then the menu starts under it, on the page rather than the screen
  expect(position).toEqual({ right: 68, top: 714 });
});

it('opens above a button too near the bottom of the screen', () => {
  // Given a button 189 above the bottom of the screen
  const button = buttonAt(579);

  // When its menu is placed
  const position = menuPosition(button);

  // Then the menu ends above it
  expect(position).toEqual({ right: 68, bottom: 125 });
});
