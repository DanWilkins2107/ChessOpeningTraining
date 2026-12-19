import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { SidePicker } from './SidePicker';

it('checks the side it is given', () => {
  // Given a picker on black
  render(<SidePicker side="black" onChange={() => {}} />);

  // When it renders

  // Then black is checked and white isn't
  expect(screen.getByRole('radio', { name: 'Black' })).toBeChecked();
  expect(screen.getByRole('radio', { name: 'White' })).not.toBeChecked();
});

it('reports the side picked', () => {
  // Given a picker on white
  const onChange = vi.fn();
  render(<SidePicker side="white" onChange={onChange} />);

  // When black is picked
  fireEvent.click(screen.getByRole('radio', { name: 'Black' }));

  // Then it reports black
  expect(onChange).toHaveBeenCalledExactlyOnceWith('black');
});

it('names each side in a tooltip', () => {
  // Given a picker
  render(<SidePicker side="white" onChange={() => {}} />);

  // When it renders

  // Then each option has its side as a tooltip
  expect(screen.getByTitle('White')).toContainElement(
    screen.getByRole('radio', { name: 'White' }),
  );
  expect(screen.getByTitle('Black')).toContainElement(
    screen.getByRole('radio', { name: 'Black' }),
  );
});
