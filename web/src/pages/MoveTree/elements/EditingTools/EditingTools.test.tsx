import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EditingTools } from './EditingTools';

const toggle = () => screen.getByRole('button', { name: 'Editing tools' });

it.each(['Make main line', 'Promote', 'Delete'])(
  'opens with %s greyed out',
  (name) => {
    render(<EditingTools />);

    expect(toggle()).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name })).toBeDisabled();
  },
);

it('collapses to its heading and opens again', () => {
  // Given the open section
  render(<EditingTools />);

  // When its heading is clicked
  fireEvent.click(toggle());

  // Then only the heading is left
  expect(toggle()).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getAllByRole('button')).toEqual([toggle()]);

  // And clicking it again brings the tools back
  fireEvent.click(toggle());
  expect(toggle()).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
});
