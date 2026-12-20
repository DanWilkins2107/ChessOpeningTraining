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

it('keeps each picker to its own side', () => {
  // Given two pickers, one on white and one on black
  render(
    <>
      <SidePicker side="white" onChange={() => {}} />
      <SidePicker side="black" onChange={() => {}} />
    </>,
  );

  // When they render

  // Then each keeps its own side checked
  const [firstWhite, secondWhite] = screen.getAllByRole('radio', {
    name: 'White',
  });
  const [firstBlack, secondBlack] = screen.getAllByRole('radio', {
    name: 'Black',
  });
  expect(firstWhite).toBeChecked();
  expect(firstBlack).not.toBeChecked();
  expect(secondBlack).toBeChecked();
  expect(secondWhite).not.toBeChecked();
});
