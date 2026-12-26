import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import {
  editorState,
  heldEditorState,
  ITALIAN,
} from '../../../../../../../../tests-shared/editorState';
import { MoveNav } from './MoveNav';

const ITALIAN_LINE = ['e4', 'e5', 'Nf3'];

function renderMoveNav(ply = 2) {
  const { held, setState } = heldEditorState(
    editorState(ITALIAN, ITALIAN_LINE, ply),
  );
  render(<MoveNav state={held.state} setState={setState} />);
  return held;
}

it.each([
  ['To start', 0],
  ['Back', 1],
  ['Forward', 3],
  ['To end', 3],
])('moves along the line when %s is pressed', (label, ply) => {
  const held = renderMoveNav();

  fireEvent.click(screen.getByRole('button', { name: label }));

  expect(held.state).toEqual(editorState(ITALIAN, ITALIAN_LINE, ply));
});

it.each([
  ['Home', 0],
  ['ArrowLeft', 1],
  ['ArrowRight', 3],
  ['End', 3],
])('moves along the line with the %s key', (key, ply) => {
  const held = renderMoveNav();

  fireEvent.keyDown(document.body, { key });

  expect(held.state).toEqual(editorState(ITALIAN, ITALIAN_LINE, ply));
});

it('goes back once per key press, stopping at the start', () => {
  // Given the board two moves in
  const held = renderMoveNav();

  // When ← is pressed twice before the page renders again
  fireEvent.keyDown(document.body, { key: 'ArrowLeft' });
  fireEvent.keyDown(document.body, { key: 'ArrowLeft' });

  // Then it goes back two moves, and a third press changes nothing
  expect(held.state.ply).toBe(0);
  fireEvent.keyDown(document.body, { key: 'ArrowLeft' });
  expect(held.state.ply).toBe(0);
});

it('leaves other keys alone', () => {
  renderMoveNav();

  // fireEvent returns false when the key's default is prevented.
  expect(fireEvent.keyDown(document.body, { key: 'Tab' })).toBe(true);
});

it('leaves keys alone that something else has used', () => {
  // Given a control on the page that handles the arrow keys itself
  const held = renderMoveNav();
  document.body.addEventListener('keydown', (event) => event.preventDefault(), {
    once: true,
  });

  // When an arrow key is pressed there
  fireEvent.keyDown(document.body, { key: 'ArrowLeft' });

  // Then the moves don't change
  expect(held.state.ply).toBe(2);
});

it.each(['input', 'textarea', 'select'])('leaves keys alone in a %s', (tag) => {
  const held = renderMoveNav();
  const field = document.body.appendChild(document.createElement(tag));

  fireEvent.keyDown(field, { key: 'ArrowLeft' });

  expect(held.state.ply).toBe(2);
  field.remove();
});

it('leaves keys alone in editable text', () => {
  const held = renderMoveNav();
  const field = document.body.appendChild(document.createElement('div'));
  field.setAttribute('contenteditable', 'true');

  fireEvent.keyDown(field, { key: 'End' });

  expect(held.state.ply).toBe(2);
  field.remove();
});

it('leaves keys alone with a modifier held', () => {
  const held = renderMoveNav();

  fireEvent.keyDown(document.body, { key: 'ArrowLeft', altKey: true });

  expect(held.state.ply).toBe(2);
});

it('disables back and to start at the start', () => {
  renderMoveNav(0);

  expect(screen.getByRole('button', { name: 'To start' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Forward' })).toBeEnabled();
});

it('disables forward and to end with nothing to come', () => {
  renderMoveNav(3);

  expect(screen.getByRole('button', { name: 'Forward' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'To end' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Back' })).toBeEnabled();
});

it.each([
  ['To start', '⏮'],
  ['Back', '◀'],
  ['Forward', '▶'],
  ['To end', '⏭'],
])('shows %s as %s', (label, icon) => {
  renderMoveNav();

  expect(screen.getByRole('button', { name: label })).toHaveTextContent(icon);
});

it('stops the page scrolling on a key it uses', () => {
  renderMoveNav();

  // fireEvent returns false when the key's default is prevented.
  expect(fireEvent.keyDown(document.body, { key: 'End' })).toBe(false);
});
