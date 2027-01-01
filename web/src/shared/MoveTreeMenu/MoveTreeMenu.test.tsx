import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { pickFromRowMenu } from '../../tests-shared/pickFromRowMenu';
import { MoveTreeMenu } from './MoveTreeMenu';

it('offers to edit the start position only where that is allowed', () => {
  const startEdit = vi.fn();
  const menu = (canEditStartPosition?: boolean) => (
    <MoveTreeMenu
      name="Italian"
      editJustClosed={false}
      canEditStartPosition={canEditStartPosition}
      startEdit={startEdit}
    />
  );

  // Given a menu that isn't told it's allowed
  const { rerender } = render(menu());
  pickFromRowMenu('Italian', 'Rename');
  expect(screen.queryByText('Edit start position')).not.toBeInTheDocument();

  // When it is allowed, and picked
  rerender(menu(true));
  pickFromRowMenu('Italian', 'Edit start position');

  // Then that edit starts
  expect(startEdit).toHaveBeenLastCalledWith('start_position');
});
