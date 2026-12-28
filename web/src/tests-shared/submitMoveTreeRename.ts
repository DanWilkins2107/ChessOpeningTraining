import { fireEvent, screen } from '@testing-library/react';

export function submitMoveTreeRename(name: string) {
  fireEvent.change(screen.getByLabelText('Move tree name'), {
    target: { value: name },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Save' }));
}
