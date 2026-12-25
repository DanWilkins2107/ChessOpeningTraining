import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { expect, it, vi } from 'vitest';
import { EditingTools } from './EditingTools';

type ToolsProps = {
  canCreateTree: boolean;
  canDelete: boolean;
  onNewTree: () => void;
  onDelete: () => void;
};

function Tools({ canCreateTree, canDelete, onNewTree, onDelete }: ToolsProps) {
  const [open, setOpen] = useState(false);
  return (
    <EditingTools
      open={open}
      onToggle={() => setOpen(!open)}
      canMakeMainLine={false}
      canPromote={false}
      canCreateTree={canCreateTree}
      canDelete={canDelete}
      onMakeMainLine={() => {}}
      onPromote={() => {}}
      onNewTree={onNewTree}
      onDelete={onDelete}
      commentBox={{
        line: ['e4'],
        comment: 'Best by test',
        onComment: () => {},
      }}
    />
  );
}

const renderTools = ({ canCreateTree = false, canDelete = false } = {}) => {
  const onNewTree = vi.fn();
  const onDelete = vi.fn();
  render(
    <Tools
      canCreateTree={canCreateTree}
      canDelete={canDelete}
      onNewTree={onNewTree}
      onDelete={onDelete}
    />,
  );
  return { onNewTree, onDelete };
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
  const { onDelete } = renderTools({ canDelete: true });
  fireEvent.click(toolsToggle());

  // When Delete is clicked
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

  // Then it asks for the delete once
  expect(onDelete).toHaveBeenCalledOnce();
});

it('asks for a new tree when New tree is clicked', () => {
  // Given the open section, on a move
  const { onNewTree } = renderTools({ canCreateTree: true });
  fireEvent.click(toolsToggle());

  // When New tree is clicked
  fireEvent.click(screen.getByRole('button', { name: 'New tree' }));

  // Then it asks for the new tree once
  expect(onNewTree).toHaveBeenCalledOnce();
});
