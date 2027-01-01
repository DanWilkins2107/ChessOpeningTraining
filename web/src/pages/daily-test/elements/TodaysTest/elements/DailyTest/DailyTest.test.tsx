import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import {
  playSquares,
  testSquare,
  wait,
} from '../../../../../../tests-shared/playBoard';
import { withLoadedSettings } from '../../../../../../tests-shared/withLoadedSettings';
import { startedTest } from '../../../../tests-shared/startedTest';
import { DailyTest } from './DailyTest';

const TEST = startedTest();

function UnsavedTest({
  saveFailure,
}: {
  saveFailure?: { busy: boolean; onRetry: () => void };
}) {
  return (
    <DailyTest test={TEST} onProgress={() => {}} saveFailure={saveFailure} />
  );
}

afterEach(() => {
  vi.useRealTimers();
});

it('blocks answers and give up until the save succeeds', async () => {
  vi.useFakeTimers();
  const onRetry = vi.fn();
  const locked = (busy: boolean) =>
    withLoadedSettings(<UnsavedTest saveFailure={{ busy, onRetry }} />);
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
  await act(async () => rerender(withLoadedSettings(<UnsavedTest />)));
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  playSquares('e2', 'e4');
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
});

it('lets a pending reply land behind the card, then resumes from it', () => {
  // Given a right answer whose save fails before the reply
  vi.useFakeTimers();
  const { rerender } = render(withLoadedSettings(<UnsavedTest />), {
    wrapper: MemoryRouter,
  });
  playSquares('e2', 'e4');
  rerender(
    withLoadedSettings(
      <UnsavedTest saveFailure={{ busy: false, onRetry: () => {} }} />,
    ),
  );

  // When the reply is due
  wait(700);

  // Then it is played, but the next move waits for the save
  expect(testSquare('e5')).toHaveAccessibleName('e5, black pawn');
  playSquares('g1', 'f3');
  expect(testSquare('g1')).toHaveAccessibleName('g1, white knight');
  rerender(withLoadedSettings(<UnsavedTest />));
  playSquares('g1', 'f3');
  expect(testSquare('f3')).toHaveAccessibleName('f3, white knight');
});

it('cancels a drag on save failure and accepts a fresh drag after retry', () => {
  vi.useFakeTimers();
  const { rerender, container } = render(withLoadedSettings(<UnsavedTest />), {
    wrapper: MemoryRouter,
  });
  const board = () => screen.getByRole('grid').parentElement!;
  const e2 = { pointerId: 1, clientX: 450, clientY: 650 };
  const e4 = { ...e2, clientY: 450 };
  const dragPawn = () => {
    // jsdom has no layout or pointer capture.
    board().getBoundingClientRect = () => new DOMRect(0, 0, 800, 800);
    board().setPointerCapture = vi.fn();
    fireEvent.pointerDown(board(), e2);
    fireEvent.pointerMove(board(), e4);
  };

  dragPawn();
  expect(container.querySelector('.board-piece-dragged')).toBeInTheDocument();
  const onRetry = () => rerender(withLoadedSettings(<UnsavedTest />));
  rerender(
    withLoadedSettings(<UnsavedTest saveFailure={{ busy: false, onRetry }} />),
  );
  fireEvent.pointerUp(board(), e4);
  fireEvent.click(screen.getByText('Try again'));
  expect(container.querySelector('.board-piece-dragged')).toBeNull();
  expect(testSquare('e2')).toHaveAccessibleName('e2, white pawn');

  dragPawn();
  fireEvent.pointerUp(board(), e4);
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
});
