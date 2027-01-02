import { screen } from '@testing-library/react';
import { vi } from 'vitest';
import { setReducedMotion } from '../../../tests-shared/setReducedMotion';
import { fakeIntersectionObserver } from './fakeIntersectionObserver';

export const setUpDemo = () => {
  vi.useFakeTimers();
  setReducedMotion(false);
  fakeIntersectionObserver();
};

export const tearDownDemo = () => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
};

// The demo boards are inert, so their squares are hidden.
export const demoSquare = (name: string) =>
  screen.getByRole('gridcell', { name: new RegExp(`^${name}`), hidden: true });
