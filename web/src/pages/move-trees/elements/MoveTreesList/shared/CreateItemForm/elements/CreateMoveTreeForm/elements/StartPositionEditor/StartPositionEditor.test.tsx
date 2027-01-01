import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { StartPositionEditor } from './StartPositionEditor';

function renderStartPosition(fen = '4k2r/8/8/8/8/8/8/R3K2R w KQk - 0 1') {
  const onChange = vi.fn();
  render(<StartPositionEditor fen={fen} side="black" onChange={onChange} />);
  return onChange;
}

it('changes the turn independently of board orientation and clears move history', () => {
  const change = renderStartPosition('4k2r/8/8/8/4P3/8/8/R3K2R b Qk e3 0 9');
  fireEvent.click(screen.getByLabelText('White moves next'));
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/4P3/8/8/R3K2R w Qk - 0 1');
});

it('offers castling only with the king and rook home and keeps FEN order', () => {
  const change = renderStartPosition('4k2r/8/8/8/8/8/8/R3K2R w Qk - 0 1');
  expect(screen.getByLabelText('Black queenside')).toBeDisabled();
  fireEvent.click(screen.getByLabelText('White kingside'));
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/8/8/R3K2R w KQk - 0 1');
});

it('writes a dash when the last right is unchecked', () => {
  const change = renderStartPosition('4k2r/8/8/8/8/8/8/4K3 b k - 0 1');
  fireEvent.click(screen.getByLabelText('Black kingside'));
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/8/8/4K3 b - - 0 1');
});

function startPositionDrag(fromPalette = false) {
  const change = renderStartPosition();
  const panel = screen.getByRole('region', { name: 'Set up the position' });
  const board = screen.getByRole('grid').parentElement!;
  board.getBoundingClientRect = () => new DOMRect(0, 0, 400, 400);
  panel.setPointerCapture = vi.fn();
  const source = fromPalette
    ? screen.getByLabelText('Place black knight')
    : board;
  const pointer = { pointerId: 7, isPrimary: true, buttons: 1 };
  // From Black's side, h1 is top left and g3 is one file right, two ranks down.
  fireEvent.pointerDown(source, { ...pointer, clientX: 25, clientY: 25 });
  return {
    change,
    panel,
    pointer,
    target: { ...pointer, clientX: 75, clientY: 125 },
  };
}

it('moves a rook on a flipped board without changing other rights', () => {
  const { change, panel, target } = startPositionDrag();
  fireEvent.pointerMove(panel, target);
  fireEvent.pointerUp(panel, target);
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/6R1/8/R3K3 w Qk - 0 1');
});

it('places a piece from the palette', () => {
  const { change, panel, target } = startPositionDrag(true);
  fireEvent.pointerMove(panel, target);
  fireEvent.pointerUp(panel, target);
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/6n1/8/R3K2R w KQk - 0 1');
});

it('removes a piece dropped outside the board', () => {
  const { change, panel, target } = startPositionDrag();
  fireEvent.pointerMove(panel, target);
  fireEvent.pointerUp(panel, { ...target, clientX: -1 });
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/8/8/R3K3 w Qk - 0 1');
});

it('leaves a small movement to the tap handler', () => {
  const { change, panel, pointer } = startPositionDrag();
  fireEvent.pointerMove(panel, { ...pointer, clientX: 27, clientY: 25 });
  fireEvent.pointerUp(panel, pointer);
  expect(panel.setPointerCapture).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});

it('ignores another pointer and abandons a cancelled drag', () => {
  const { change, panel, target } = startPositionDrag();
  fireEvent.pointerMove(panel, target);
  fireEvent.pointerUp(panel, { ...target, pointerId: 8 });
  fireEvent.pointerCancel(panel, target);
  fireEvent.pointerUp(panel, target);
  expect(change).not.toHaveBeenCalled();
});
