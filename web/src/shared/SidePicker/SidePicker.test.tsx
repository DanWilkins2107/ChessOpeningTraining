import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { SidePicker } from './SidePicker';

it('has the given side picked', () => {
  render(<SidePicker side="black" onChange={() => {}} />);

  expect(screen.getByRole('radio', { name: 'Black' })).toBeChecked();
  expect(screen.getByRole('radio', { name: 'White' })).not.toBeChecked();
});

it('reports the side picked', () => {
  // Given White picked
  const onChange = vi.fn();
  render(<SidePicker side="white" onChange={onChange} />);

  // When Black is picked
  fireEvent.click(screen.getByRole('radio', { name: 'Black' }));

  // Then it reports black
  expect(onChange).toHaveBeenCalledExactlyOnceWith('black');
});
