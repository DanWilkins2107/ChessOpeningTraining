import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { MoveNav } from './MoveNav';

function renderMoveNav(canBack = true, canForward = true) {
  const handlers = {
    onToStart: vi.fn(),
    onBack: vi.fn(),
    onForward: vi.fn(),
    onToEnd: vi.fn(),
  };
  render(
    <MoveNav
      canBack={canBack}
      canForward={canForward}
      onToStart={handlers.onToStart}
      onBack={handlers.onBack}
      onForward={handlers.onForward}
      onToEnd={handlers.onToEnd}
    />,
  );
  return handlers;
}

it.each([
  ['To start', 'onToStart'],
  ['Back', 'onBack'],
  ['Forward', 'onForward'],
  ['To end', 'onToEnd'],
] as const)('runs %s when its button is pressed', (label, handler) => {
  const handlers = renderMoveNav();

  fireEvent.click(screen.getByRole('button', { name: label }));

  expect(handlers[handler]).toHaveBeenCalledOnce();
});

it.each([
  ['Home', 'onToStart'],
  ['ArrowLeft', 'onBack'],
  ['ArrowRight', 'onForward'],
  ['End', 'onToEnd'],
] as const)('runs %s from the keyboard', (key, handler) => {
  const handlers = renderMoveNav();

  fireEvent.keyDown(document.body, { key });

  expect(handlers[handler]).toHaveBeenCalledOnce();
});

it('leaves other keys alone', () => {
  renderMoveNav();

  // fireEvent returns false when the key's default is prevented.
  expect(fireEvent.keyDown(document.body, { key: 'Tab' })).toBe(true);
});

it('leaves keys alone that something else has used', () => {
  // Given a control on the page that handles the arrow keys itself
  const handlers = renderMoveNav();
  document.body.addEventListener('keydown', (event) => event.preventDefault(), {
    once: true,
  });

  // When an arrow key is pressed there
  fireEvent.keyDown(document.body, { key: 'ArrowLeft' });

  // Then the moves don't change
  expect(handlers.onBack).not.toHaveBeenCalled();
});

it.each(['input', 'textarea', 'select'])('leaves keys alone in a %s', (tag) => {
  const handlers = renderMoveNav();
  const field = document.body.appendChild(document.createElement(tag));

  fireEvent.keyDown(field, { key: 'ArrowLeft' });

  expect(handlers.onBack).not.toHaveBeenCalled();
  field.remove();
});

it('leaves keys alone in editable text', () => {
  const handlers = renderMoveNav();
  const field = document.body.appendChild(document.createElement('div'));
  field.setAttribute('contenteditable', 'true');

  fireEvent.keyDown(field, { key: 'End' });

  expect(handlers.onToEnd).not.toHaveBeenCalled();
  field.remove();
});

it('leaves keys alone with a modifier held', () => {
  const handlers = renderMoveNav();

  fireEvent.keyDown(document.body, { key: 'ArrowLeft', altKey: true });

  expect(handlers.onBack).not.toHaveBeenCalled();
});

it('disables back and to start at the start', () => {
  renderMoveNav(false, true);

  expect(screen.getByRole('button', { name: 'To start' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Forward' })).toBeEnabled();
});

it('disables forward and to end with nothing to come', () => {
  renderMoveNav(true, false);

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
