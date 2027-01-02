import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import {
  observerCreated,
  disconnect,
  fakeIntersectionObserver,
  observe,
  reportOnScreen,
} from '../../tests-shared/fakeIntersectionObserver';
import { RATING_LEVELS } from '../../router.constants';
import { DailyTestSection } from './DailyTestSection';
import {
  GENERAL_TEST,
  TESTS_BY_LEVEL_PATH,
} from './elements/exampleTest/exampleTest.constants';

beforeEach(() => {
  fakeIntersectionObserver();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

const exampleTest = () => screen.getByRole('img', { name: /^An example test/ });
const boards = () => exampleTest().firstElementChild;

const texts = (selector: string) =>
  [...document.querySelectorAll(selector)].map(
    ({ textContent }) => textContent,
  );
const names = () => texts('.daily-test-name');
const boardNamesOf = (test?: { name: string }[]) =>
  test?.map(({ name }) => name);

it('shows the general boards when no rating is picked', () => {
  // When the section shows without a rating
  render(<DailyTestSection />);

  // Then it has the general boards
  expect(names()).toEqual(boardNamesOf(GENERAL_TEST));
});

it.each(RATING_LEVELS)('shows $label its own ten boards', (level) => {
  // When the section shows for a rating
  render(<DailyTestSection level={level} />);

  // Then it has that rating's ten boards, not the general ones
  expect(new Set(names()).size).toBe(10);
  expect(names()).toEqual(boardNamesOf(TESTS_BY_LEVEL_PATH[level.path]));
  expect(names()).not.toEqual(boardNamesOf(GENERAL_TEST));
});

it('marks only the fifth and ninth boards wrong', () => {
  // When the section shows
  render(<DailyTestSection />);

  // Then only those two have a cross
  expect(texts('.daily-test-mark').join('')).toBe('✓✓✓✓✕✓✓✓✕✓');
});

it('waits to mark the boards until they are well on screen', () => {
  // Given the section below the screen
  render(<DailyTestSection />);

  // When it is only 39% visible
  reportOnScreen(0.39);

  // Then nothing is marked, and it keeps watching
  expect(boards()).toHaveAttribute('data-seen', 'false');
  expect(observe).toHaveBeenCalledExactlyOnceWith(exampleTest());
  expect(observerCreated).toHaveBeenCalledExactlyOnceWith({ threshold: 0.4 });
  expect(disconnect).not.toHaveBeenCalled();
});

it('marks the boards once on screen, and stops watching', () => {
  // Given the section below the screen
  render(<DailyTestSection />);

  // When it reaches 40% visibility
  reportOnScreen(0, 0.4);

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
