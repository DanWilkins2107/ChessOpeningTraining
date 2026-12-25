import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../tests-shared/moveNode';
import {
  editorState,
  heldEditorState,
  ITALIAN,
} from '../../../../../../../../tests-shared/editorState';
import { EditingTools } from './EditingTools';

const renderTools = (state = editorState(ITALIAN, [])) => {
  const { held, setState } = heldEditorState(state);
  render(<EditingTools state={held.state} setState={setState} />);
  return held;
};

const toolsToggle = () => screen.getByRole('button', { name: 'Editing tools' });

it('starts shut, showing only its heading', () => {
  renderTools();

  expect(toolsToggle()).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getAllByRole('button')).toEqual([toolsToggle()]);
});

it.each(['Make main line', 'Promote', 'Delete'])(
  'opens with %s greyed out',
  (name) => {
    renderTools();

    fireEvent.click(toolsToggle());

    expect(toolsToggle()).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name })).toBeDisabled();
  },
);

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

it('leaves only Delete available on the main line', () => {
  renderTools(editorState(ITALIAN, ['e4', 'e5']));

  fireEvent.click(toolsToggle());

  expect(screen.getByRole('button', { name: 'Make main line' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Promote' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Delete' })).toBeEnabled();
});

it('makes the line up to the current move the main line, staying on it', () => {
  // Given 1. e4 c5 walked as a sideline of 1. d4, back on e4
  const tree = [move('d4'), move('e4', move('e5'), move('c5'))];
  const held = renderTools(editorState(tree, ['e4', 'c5'], 1));
  fireEvent.click(toolsToggle());

  // When it is made the main line
  fireEvent.click(screen.getByRole('button', { name: 'Make main line' }));

  // Then only e4 moves first, and forward still leads on to c5
  expect(held.state).toEqual(
    editorState(
      [move('e4', move('e5'), move('c5')), move('d4')],
      ['e4', 'c5'],
      1,
    ),
  );
});

it('promotes the current move, staying on it', () => {
  // Given the board on 1... c6, the last of three replies
  const tree = [move('e4', move('e5'), move('c5'), move('c6'))];
  const held = renderTools(editorState(tree, ['e4', 'c6']));
  fireEvent.click(toolsToggle());

  // When it is promoted
  fireEvent.click(screen.getByRole('button', { name: 'Promote' }));

  // Then it swaps with c5
  expect(held.state).toEqual(
    editorState([move('e4', move('e5'), move('c6'), move('c5'))], ['e4', 'c6']),
  );
});

it('deletes the current move, stepping back to its parent', () => {
  // Given the open section, on 1... c5
  const held = renderTools(editorState(ITALIAN, ['e4', 'c5']));
  fireEvent.click(toolsToggle());

  // When Delete is clicked
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

  // Then c5 is gone and the board is on e4
  expect(held.state).toEqual(
    editorState([move('e4', move('e5', move('Nf3')))], ['e4']),
  );
});
