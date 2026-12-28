import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { ClosingSection } from './ClosingSection';

const observe = vi.fn();
const disconnect = vi.fn();
let options: IntersectionObserverInit | undefined;
let reportOnScreen: (...onScreen: boolean[]) => void;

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
        reportOnScreen = (...onScreen) =>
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

const renderSection = () =>
  render(<ClosingSection />, { wrapper: MemoryRouter });

const section = () => screen.getByRole('heading').parentElement;

it('keeps the pieces down until the section is well on screen', () => {
  // Given the section below the screen
  renderSection();

  // When it is still not on screen
  reportOnScreen(false);

  // Then the pieces stay down, and it keeps watching
  expect(section()).toHaveAttribute('data-seen', 'false');
  expect(observe).toHaveBeenCalledExactlyOnceWith(section());
  expect(options).toEqual({ threshold: 0.4 });
  expect(disconnect).not.toHaveBeenCalled();
});

it('raises the pieces once, when the section comes on screen', () => {
  // Given the section below the screen
  renderSection();

  // When it comes on screen
  reportOnScreen(false, true);

  // Then the pieces rise, and it stops watching
  expect(section()).toHaveAttribute('data-seen', 'true');
  expect(disconnect).toHaveBeenCalledOnce();
});

it('stops watching once it is gone', () => {
  // Given the section below the screen
  const { unmount } = renderSection();

  // When it leaves the page
  unmount();

  // Then it no longer watches
  expect(disconnect).toHaveBeenCalledOnce();
});
