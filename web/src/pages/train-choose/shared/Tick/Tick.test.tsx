import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Tick } from './Tick';

it('is a plain, usable checkbox by default', () => {
  // Given an unticked box
  const onChange = vi.fn();
  render(<Tick label="All of London" checked={false} onChange={onChange} />);
  const box = screen.getByRole('checkbox', { name: 'All of London' });

  // When it is clicked
  fireEvent.click(box);

  // Then it asks to change
  expect(onChange).toHaveBeenCalledOnce();
  expect(box).toBeEnabled();
  expect(box).not.toBePartiallyChecked();
});

it('shows part chosen, and stops once it is not', () => {
  // Given a part-chosen box
  const { rerender } = render(
    <Tick checked={false} partial onChange={() => {}} />,
  );
  expect(screen.getByRole('checkbox')).toBePartiallyChecked();

  // When all of it is chosen
  rerender(<Tick checked onChange={() => {}} />);

  // Then it is ticked instead
  expect(screen.getByRole('checkbox')).not.toBePartiallyChecked();
  expect(screen.getByRole('checkbox')).toBeChecked();
});
