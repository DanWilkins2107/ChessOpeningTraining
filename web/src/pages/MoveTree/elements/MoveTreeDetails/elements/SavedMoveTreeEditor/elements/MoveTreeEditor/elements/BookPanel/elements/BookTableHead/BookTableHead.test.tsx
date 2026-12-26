import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { BookTableHead } from './BookTableHead';

it('names each column', () => {
  render(
    <table>
      <BookTableHead />
    </table>,
  );

  expect(
    screen.getAllByRole('columnheader').map((header) => header.textContent),
  ).toEqual(['Move', 'Games', 'Share', 'White / Draw / Black']);
});
