import { act } from '@testing-library/react';
import { vi } from 'vitest';

type Callback = (entries: { isIntersecting: boolean }[]) => void;

export const observe = vi.fn();
export const disconnect = vi.fn();
export const observerCreated = vi.fn();

let callback: Callback;

export const reportOnScreen = (...onScreen: boolean[]) =>
  act(() => callback(onScreen.map((isIntersecting) => ({ isIntersecting }))));

export const fakeIntersectionObserver = () =>
  // mock-reason: jsdom lays nothing out, so nothing is ever on screen.
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe = observe;
      disconnect = disconnect;
      constructor(onChange: Callback, options?: IntersectionObserverInit) {
        callback = onChange;
        observerCreated(options);
      }
    },
  );
