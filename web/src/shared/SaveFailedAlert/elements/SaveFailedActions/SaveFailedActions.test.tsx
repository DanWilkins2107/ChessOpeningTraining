import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { SaveFailedActions } from './SaveFailedActions';

const failedButton = (name: string) => screen.getByRole('button', { name });

it('retries or reverts from its buttons', () => {
  const onRetry = vi.fn();
  const onRevert = vi.fn();
  render(
    <SaveFailedActions busy={false} onRetry={onRetry} onRevert={onRevert} />,
  );

  fireEvent.click(failedButton('Try again'));
  expect(onRetry).toHaveBeenCalledOnce();
  expect(onRevert).not.toHaveBeenCalled();

  fireEvent.click(failedButton('Revert to last saved'));
  expect(onRevert).toHaveBeenCalledOnce();
});

it('ignores its buttons while trying, keeping the focus', () => {
  // Given Try again focused, then trying
  const onRetry = vi.fn();
  const actions = (busy: boolean) => (
    <SaveFailedActions busy={busy} onRetry={onRetry} onRevert={() => {}} />
  );
  const { rerender } = render(actions(false));
  failedButton('Try again').focus();
  rerender(actions(true));
  expect(failedButton('Trying…')).toHaveFocus();

  // When it is pressed again
  fireEvent.click(failedButton('Trying…'));

  // Then nothing more is tried, and reverting is off
  expect(onRetry).not.toHaveBeenCalled();
  expect(failedButton('Revert to last saved')).toBeDisabled();
});
