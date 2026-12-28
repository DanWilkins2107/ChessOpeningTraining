import { render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MoveTreeLoading } from './MoveTreeLoading';

it('shows the move buttons, all disabled, below the placeholder board', () => {
  // Given a move tree that is loading

  // When its placeholder renders
  render(<MoveTreeLoading />);

  // Then the move buttons follow the board, with nothing to press
  const nav = screen.getByRole('group', { name: 'Move navigation' });
  const buttons = within(nav).getAllByRole('button');
  expect(buttons).toHaveLength(4);
  for (const button of buttons) expect(button).toBeDisabled();
  expect(
    screen
      .getByRole('status', { name: 'Loading board' })
      .compareDocumentPosition(nav),
  ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
});
