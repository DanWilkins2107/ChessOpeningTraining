import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EditingTools } from './EditingTools';

const toolsToggle = () => screen.getByRole('button', { name: 'Editing tools' });

it.each(['Make main line', 'Promote', 'Delete'])(
  'opens with %s greyed out',
  (name) => {
    render(<EditingTools />);

    expect(toolsToggle()).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name })).toBeDisabled();
  },
);

it('collapses to its heading and opens again', () => {
  // Given the open section
  render(<EditingTools />);

  // When its heading is clicked
  fireEvent.click(toolsToggle());

  // Then only the heading is left
  expect(toolsToggle()).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getAllByRole('button')).toEqual([toolsToggle()]);

  // And clicking it again brings the tools back
  fireEvent.click(toolsToggle());
  expect(toolsToggle()).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
});
