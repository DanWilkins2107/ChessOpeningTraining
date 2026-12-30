import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import {
  playSquares,
  testSquare,
  wait,
} from '../../../../tests-shared/playBoard';
import { withLoadedSettings } from '../../../../tests-shared/withLoadedSettings';
import { DailyTest } from './DailyTest';

afterEach(() => {
  vi.useRealTimers();
});

it('blocks answers and give up until the save succeeds', async () => {
  vi.useFakeTimers();
  const onRetry = vi.fn();
  const locked = (busy: boolean) =>
    withLoadedSettings(<DailyTest saveFailure={{ busy, onRetry }} />);
  const { rerender } = render(locked(false), { wrapper: MemoryRouter });
  expect(screen.getByRole('alert')).toHaveTextContent(
    'Your latest answers are still here',
  );
  expect(screen.queryByText('Revert to last saved')).not.toBeInTheDocument();
  fireEvent.click(screen.getByText('Give up'));
  playSquares('e2', 'e4');
  wait(1500);
  expect(testSquare('e2')).toHaveAccessibleName('e2, white pawn');
  fireEvent.click(screen.getByText('Try again'));
  rerender(locked(true));
  fireEvent.click(screen.getByText('Trying\u2026'));
  expect(onRetry).toHaveBeenCalledOnce();
  await act(async () => rerender(withLoadedSettings(<DailyTest />)));
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  playSquares('e2', 'e4');
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
});

it('holds a pending reply and resumes from the same move', () => {
  vi.useFakeTimers();
  const { rerender } = render(withLoadedSettings(<DailyTest />), {
    wrapper: MemoryRouter,
  });
  playSquares('e2', 'e4');
  rerender(
    withLoadedSettings(
      <DailyTest saveFailure={{ busy: false, onRetry: () => {} }} />,
    ),
  );
  wait(600);
  expect(testSquare('e7')).toHaveAccessibleName('e7, black pawn');
  rerender(withLoadedSettings(<DailyTest />));
  wait(600);
  expect(testSquare('e5')).toHaveAccessibleName('e5, black pawn');
});
