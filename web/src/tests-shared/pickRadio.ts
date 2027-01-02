import { fireEvent, screen } from '@testing-library/react';

export const pickRadio = (name: string) =>
  fireEvent.click(screen.getByRole('radio', { name }));
