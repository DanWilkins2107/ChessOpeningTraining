import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EditingTools } from './EditingTools';

const toolsToggle = () => screen.getByRole('button', { name: 'Editing tools' });

it('starts shut, showing only its heading', () => {
  render(<EditingTools />);

  expect(toolsToggle()).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getAllByRole('button')).toEqual([toolsToggle()]);
});

it.each(['Make main line', 'Promote', 'Delete'])(
  'opens with %s greyed out',
  (name) => {
    render(<EditingTools />);

    fireEvent.click(toolsToggle());

    expect(toolsToggle()).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name })).toBeDisabled();
  },
);

it('shuts again when its heading is clicked', () => {
  // Given the open section
  render(<EditingTools />);
  fireEvent.click(toolsToggle());

  // When its heading is clicked
  fireEvent.click(toolsToggle());

  // Then only the heading is left
  expect(toolsToggle()).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getAllByRole('button')).toEqual([toolsToggle()]);
});
