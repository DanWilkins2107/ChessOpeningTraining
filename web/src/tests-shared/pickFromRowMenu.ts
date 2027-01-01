import { fireEvent, screen } from '@testing-library/react';

export function pickFromRowMenu(row: string, label: string) {
  fireEvent.click(
    screen.getByRole('button', { name: `More actions for ${row}` }),
  );
  fireEvent.click(screen.getByText(label));
}
