import { act, fireEvent, screen } from '@testing-library/react';
import { vi } from 'vitest';

export const testSquare = (name: string) =>
  screen.getByRole('gridcell', { name: new RegExp(`^${name}`) });

export const playSquares = (from: string, to: string) => {
  fireEvent.click(testSquare(from));
  fireEvent.click(testSquare(to));
};

export const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));
