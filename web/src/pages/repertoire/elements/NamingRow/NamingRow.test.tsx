import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { NamingRow } from './NamingRow';

it('shows its fields', () => {
  // Given a row with a field
  render(
    <NamingRow onSubmit={() => {}}>
      <input aria-label="Name" />
    </NamingRow>,
  );

  // When it renders

  // Then the field shows
  expect(screen.getByLabelText('Name')).toBeInTheDocument();
});

it('submits as a form', () => {
  // Given a row with a submit button
  const onSubmit = vi.fn((event: { preventDefault: () => void }) =>
    event.preventDefault(),
  );
  render(
    <NamingRow onSubmit={onSubmit}>
      <button>Create</button>
    </NamingRow>,
  );

  // When the button is clicked
  fireEvent.click(screen.getByRole('button', { name: 'Create' }));

  // Then it submits
  expect(onSubmit).toHaveBeenCalledOnce();
});

it('shows an error', () => {
  // Given a row with an error
  render(
    <NamingRow onSubmit={() => {}} error="Name taken">
      <input aria-label="Name" />
    </NamingRow>,
  );

  // When it renders

  // Then the error shows
  expect(screen.getByText('Name taken')).toBeInTheDocument();
});

it('shows no error without one', () => {
  // Given a row with no error
  const { container } = render(
    <NamingRow onSubmit={() => {}}>
      <input aria-label="Name" />
    </NamingRow>,
  );

  // When it renders

  // Then only the fields row shows
  expect(container.querySelector('form')?.children).toHaveLength(1);
});

it('adds the class it is given', () => {
  // Given a row with an extra class
  const { container } = render(
    <NamingRow onSubmit={() => {}} className="extra">
      <input aria-label="Name" />
    </NamingRow>,
  );

  // When it renders

  // Then the form keeps its own class and gains the extra one
  expect(container.querySelector('form')).toHaveClass('naming-row', 'extra');
});
