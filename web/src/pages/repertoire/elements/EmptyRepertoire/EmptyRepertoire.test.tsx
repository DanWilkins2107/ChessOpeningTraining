import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { EmptyRepertoire } from './EmptyRepertoire';

const renderEmpty = (focus: { moveTree?: boolean; folder?: boolean } = {}) => {
  const onCreateMoveTree = vi.fn();
  const onCreateFolder = vi.fn();
  render(
    <EmptyRepertoire
      onCreateMoveTree={onCreateMoveTree}
      onCreateFolder={onCreateFolder}
      focusCreateMoveTree={focus.moveTree}
      focusCreateFolder={focus.folder}
    />,
  );
  return { onCreateMoveTree, onCreateFolder };
};

it('asks to create a move tree when the button is pressed', () => {
  // Given the empty state
  const { onCreateMoveTree, onCreateFolder } = renderEmpty();

  // When the user presses Create move tree
  fireEvent.click(screen.getByRole('button', { name: 'Create move tree' }));

  // Then it asks for a new move tree only
  expect(onCreateMoveTree).toHaveBeenCalledOnce();
  expect(onCreateFolder).not.toHaveBeenCalled();
});

it('asks to create a folder when the button is pressed', () => {
  // Given the empty state
  const { onCreateMoveTree, onCreateFolder } = renderEmpty();

  // When the user presses Create folder
  fireEvent.click(screen.getByRole('button', { name: 'Create folder' }));

  // Then it asks for a new folder only
  expect(onCreateFolder).toHaveBeenCalledOnce();
  expect(onCreateMoveTree).not.toHaveBeenCalled();
});

it('focuses neither button unless asked to', () => {
  // Given the empty state without focus

  // When it renders
  renderEmpty();

  // Then neither button has focus
  expect(
    screen.getByRole('button', { name: 'Create move tree' }),
  ).not.toHaveFocus();
  expect(
    screen.getByRole('button', { name: 'Create folder' }),
  ).not.toHaveFocus();
});

it('focuses Create move tree when asked to', () => {
  // Given the empty state asked to focus the move tree button

  // When it renders
  renderEmpty({ moveTree: true });

  // Then Create move tree has focus
  expect(
    screen.getByRole('button', { name: 'Create move tree' }),
  ).toHaveFocus();
});

it('focuses Create folder when asked to', () => {
  // Given the empty state asked to focus the folder button

  // When it renders
  renderEmpty({ folder: true });

  // Then Create folder has focus
  expect(screen.getByRole('button', { name: 'Create folder' })).toHaveFocus();
});

it('says there is nothing here yet, without exposing its decorative tiles', () => {
  // Given the empty state

  // When it renders
  renderEmpty();

  // Then the heading shows and the pawn is hidden from assistive tech
  expect(
    screen.getByRole('heading', { name: 'Nothing here yet' }),
  ).toBeInTheDocument();
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
});
