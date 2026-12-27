import { fireEvent, screen } from '@testing-library/react';

export function pickFromFolderMenu(folder: string, label: string) {
  fireEvent.click(
    screen.getByRole('button', { name: `More actions for ${folder}` }),
  );
  // By text, as jsdom never opens a popover, so its buttons count as hidden.
  fireEvent.click(screen.getByText(label));
}
