import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { DailyTestSection } from './DailyTestSection';

const observe = vi.fn();
const disconnect = vi.fn();
let options: IntersectionObserverInit | undefined;
let report: (...onScreen: boolean[]) => void;

beforeEach(() => {
  // mock-reason: jsdom lays nothing out, so nothing is ever on screen.
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe = observe;
      disconnect = disconnect;
      constructor(
        callback: (entries: { isIntersecting: boolean }[]) => void,
        init?: IntersectionObserverInit,
      ) {
        options = init;
        report = (...onScreen) =>
          act(() =>
            callback(onScreen.map((isIntersecting) => ({ isIntersecting }))),
          );
      }
    },
  );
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
  report(false);

  // Then nothing is marked, and it keeps watching
  expect(boards()).toHaveAttribute('data-seen', 'false');
  expect(observe).toHaveBeenCalledExactlyOnceWith(exampleTest());
  expect(options).toEqual({ threshold: 0.4 });
  expect(disconnect).not.toHaveBeenCalled();
});

it('marks the boards once on screen, and stops watching', () => {
  // Given the section below the screen
  render(<DailyTestSection />);

  // When it comes on screen
  report(false, true);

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
