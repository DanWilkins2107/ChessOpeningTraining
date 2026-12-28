import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import {
  created,
  disconnect,
  fakeIntersectionObserver,
  observe,
  reportOnScreen,
} from '../../tests-shared/fakeIntersectionObserver';
import { DailyTestSection } from './DailyTestSection';

beforeEach(() => {
  fakeIntersectionObserver();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

const exampleTest = () => screen.getByRole('img', { name: /^An example test/ });
const boards = () => exampleTest().firstElementChild;

it('waits to mark the boards until they are well on screen', () => {
  // Given the section below the screen
  render(<DailyTestSection />);

  // When it is reported as still off screen
  reportOnScreen(false);

  // Then nothing is marked, and it keeps watching
  expect(boards()).toHaveAttribute('data-seen', 'false');
  expect(observe).toHaveBeenCalledExactlyOnceWith(exampleTest());
  expect(created).toHaveBeenCalledExactlyOnceWith({ threshold: 0.4 });
  expect(disconnect).not.toHaveBeenCalled();
});

it('marks the boards once on screen, and stops watching', () => {
  // Given the section below the screen
  render(<DailyTestSection />);

  // When it comes on screen
  reportOnScreen(false, true);

  // Then the boards are marked
  expect(boards()).toHaveAttribute('data-seen', 'true');
  expect(disconnect).toHaveBeenCalledOnce();
});

it('stops watching once it is gone', () => {
  // Given the section below the screen
  const { unmount } = render(<DailyTestSection />);

  // When it leaves the page
  unmount();

  // Then it no longer watches
  expect(disconnect).toHaveBeenCalledOnce();
});
