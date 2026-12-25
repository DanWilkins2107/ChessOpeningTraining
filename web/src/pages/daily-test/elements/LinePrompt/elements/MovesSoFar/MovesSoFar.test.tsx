import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { MovesSoFar } from './MovesSoFar';

const moveRows = () =>
  screen.getAllByRole('listitem').map((row) => row.textContent);

it('pairs the moves by number, ending on the one asked for', () => {
  render(<MovesSoFar moves={['e4', 'e5', 'Nf3']} asking />);

  expect(moveRows()).toEqual(['1.e4e5', '2.Nf3?']);
  expect(screen.getByText('?')).toHaveAttribute('data-asked', 'true');
  expect(screen.getByText('Nf3')).toHaveAttribute('data-asked', 'false');
});

it('lists only the moves played while none is asked for', () => {
  render(<MovesSoFar moves={['e4', 'e5', 'Nf3']} asking={false} />);

  expect(moveRows()).toEqual(['1.e4e5', '2.Nf3']);
});

it('scrolls to the latest move', () => {
  // jsdom has no layout, so every element is given a height to scroll through.
  const height = vi
    .spyOn(Element.prototype, 'scrollHeight', 'get')
    .mockReturnValue(500);

  render(<MovesSoFar moves={['e4', 'e5', 'Nf3']} asking />);

  expect(screen.getByRole('region', { name: 'Moves so far' }).scrollTop).toBe(
    500,
  );
  height.mockRestore();
});
