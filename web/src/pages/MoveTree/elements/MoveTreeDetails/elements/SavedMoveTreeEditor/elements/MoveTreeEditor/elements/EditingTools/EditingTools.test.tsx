import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { expect, it, vi } from 'vitest';
import { EditingTools } from './EditingTools';

type ToolsProps = { canDelete: boolean; onDelete: () => void };

function Tools({ canDelete, onDelete }: ToolsProps) {
  const [open, setOpen] = useState(false);
  return (
    <EditingTools
      open={open}
      onToggle={() => setOpen(!open)}
      canMakeMainLine={false}
      canPromote={false}
      canDelete={canDelete}
      onMakeMainLine={() => {}}
      onPromote={() => {}}
      onDelete={onDelete}
      newTree={{
        name: 'Italian',
        side: 'white',
        startFen: null,
        folderId: null,
        moves: [],
        line: [],
      }}
      commentBox={{
        line: ['e4'],
        comment: 'Best by test',
        onComment: () => {},
      }}
    />
  );
}

const renderTools = (canDelete = false) => {
  const onDelete = vi.fn();
  render(<Tools canDelete={canDelete} onDelete={onDelete} />);
  return onDelete;
};

const toolsToggle = () => screen.getByRole('button', { name: 'Editing tools' });

it('starts shut, showing only its heading', () => {
  renderTools();

  expect(toolsToggle()).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getAllByRole('button')).toEqual([toolsToggle()]);
});

it.each(['Make main line', 'Promote', 'New tree', 'Delete'])(
  'opens with %s greyed out',
  (name) => {
    renderTools();

    fireEvent.click(toolsToggle());

    expect(toolsToggle()).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name })).toBeDisabled();
  },
);

it('shows the comment box with the tools only while open', () => {
  renderTools();
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument();

  fireEvent.click(toolsToggle());

  expect(screen.getByRole('textbox')).toHaveValue('Best by test');
});

it('shuts again when its heading is clicked', () => {
  // Given the open section
  renderTools();
  fireEvent.click(toolsToggle());

  // When its heading is clicked
  fireEvent.click(toolsToggle());

  // Then only the heading is left
  expect(toolsToggle()).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getAllByRole('button')).toEqual([toolsToggle()]);
});

it('deletes when Delete is clicked', () => {
  // Given the open section, with a move to delete
  const onDelete = renderTools(true);
  fireEvent.click(toolsToggle());

  // When Delete is clicked
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

  // Then it asks for the delete once
  expect(onDelete).toHaveBeenCalledOnce();
});

it.each(['Editing tools', 'Make main line', 'Promote', 'Delete'])(
  'draws an icon on %s',
  (name) => {
    renderTools();
    fireEvent.click(toolsToggle());

    expect(
      screen.getByRole('button', { name }).querySelector('svg path'),
    ).toBeInTheDocument();
  },
);
