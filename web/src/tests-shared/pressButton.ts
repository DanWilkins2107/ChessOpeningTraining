import { fireEvent, screen } from '@testing-library/react';

export const pressButton = (name: string | RegExp) =>
  fireEvent.click(screen.getByRole('button', { name }));
