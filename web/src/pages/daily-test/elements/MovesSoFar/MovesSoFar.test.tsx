import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MovesSoFar } from './MovesSoFar';

const rows = () =>
  screen.getAllByRole('listitem').map((row) => row.textContent);

it('pairs the moves by number, ending on the one asked for', () => {
  render(<MovesSoFar moves={['e4', 'e5', 'Nf3']} asking />);

  expect(rows()).toEqual(['1.e4e5', '2.Nf3?']);
  expect(screen.getByText('?')).toHaveAttribute('data-asked', 'true');
  expect(screen.getByText('Nf3')).toHaveAttribute('data-asked', 'false');
});

it('lists only the moves played while none is asked for', () => {
  render(<MovesSoFar moves={['e4', 'e5', 'Nf3']} asking={false} />);

  expect(rows()).toEqual(['1.e4e5', '2.Nf3']);
});
