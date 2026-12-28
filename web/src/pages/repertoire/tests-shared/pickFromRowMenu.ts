import { fireEvent, screen } from '@testing-library/react';

export function pickFromRowMenu(row: string, label: string) {
  fireEvent.click(
    screen.getByRole('button', { name: `More actions for ${row}` }),
  );
  // By text, as jsdom never opens a popover, so its buttons count as hidden.
  fireEvent.click(screen.getByText(label));
}
