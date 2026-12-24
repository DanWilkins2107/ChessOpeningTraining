import { fireEvent, screen } from '@testing-library/react';

// Renames a move tree shown on the page, by its pencil.
export async function renameMoveTree(from: string, to: string) {
  fireEvent.click(
    await screen.findByRole('button', { name: `Rename ${from}` }),
  );
  fireEvent.change(screen.getByLabelText('Move tree name'), {
    target: { value: to },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Save' }));
}
