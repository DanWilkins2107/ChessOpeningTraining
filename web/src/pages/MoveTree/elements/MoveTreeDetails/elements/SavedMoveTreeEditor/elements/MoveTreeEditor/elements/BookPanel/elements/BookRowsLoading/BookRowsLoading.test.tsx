import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { BookRowsLoading } from './BookRowsLoading';

it('holds the place of five rows', () => {
  render(
    <table>
      <tbody>
        <BookRowsLoading />
      </tbody>
    </table>,
  );

  expect(screen.getByRole('status').children).toHaveLength(5);
});
