import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { StartPositionEditor } from './StartPositionEditor';

function renderStartPosition(fen = '4k2r/8/8/8/8/8/8/R3K2R w KQk - 0 1') {
  const onChange = vi.fn();
  render(<StartPositionEditor fen={fen} side="black" onChange={onChange} />);
  return onChange;
}

it('changes the turn independently of board orientation and clears move history', () => {
  // Given Black to move, with an en passant square and a move count
  const change = renderStartPosition('4k2r/8/8/8/4P3/8/8/R3K2R b Qk e3 0 9');

  // When White is picked to move next
  fireEvent.click(screen.getByLabelText('White moves next'));

  // Then the turn changes and the move history is cleared
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/4P3/8/8/R3K2R w Qk - 0 1');
});

it('offers castling only with the king and rook home and keeps FEN order', () => {
  // Given no black rook on a8, and White's kingside castling off
  const change = renderStartPosition('4k2r/8/8/8/8/8/8/R3K2R w Qk - 0 1');
  expect(screen.getByLabelText('Black queenside')).toBeDisabled();

  // When White's kingside castling is ticked
  fireEvent.click(screen.getByLabelText('White kingside'));

  // Then it joins the others in FEN order
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/8/8/R3K2R w KQk - 0 1');
});

it('writes a dash when the last right is unchecked', () => {
  // Given only Black's kingside castling allowed
  const change = renderStartPosition('4k2r/8/8/8/8/8/8/4K3 b k - 0 1');

  // When it is unticked
  fireEvent.click(screen.getByLabelText('Black kingside'));

  // Then the FEN has a dash for castling
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/8/8/4K3 b - - 0 1');
});

// From Black's side, h1 is top left and g3 is one file right, two ranks down.
const H1 = { clientX: 25, clientY: 25 };
const G1 = { clientX: 75, clientY: 25 };
const G3 = { clientX: 75, clientY: 125 };

function startPositionDrag(
  source: 'board' | 'palette',
  press: PointerEventInit = H1,
) {
  const change = renderStartPosition();
  const panel = screen.getByRole('region', { name: 'Set up the position' });
  const board = screen.getByRole('grid').parentElement!;
  board.getBoundingClientRect = () => new DOMRect(0, 0, 400, 400);
  panel.setPointerCapture = vi.fn();
  const pressed =
    source === 'palette' ? screen.getByLabelText('Place black knight') : board;
  const pointer = { pointerId: 7, isPrimary: true, buttons: 1 };
  fireEvent.pointerDown(pressed, { ...pointer, ...press });
  return { change, panel, pointer, target: { ...pointer, ...G3 } };
}

function expectNoDrag(panel: HTMLElement, change: () => void) {
  expect(panel.setPointerCapture).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
}

it('moves a rook on a flipped board without changing other rights', () => {
  // Given the h1 rook is pressed
  const { change, panel, target } = startPositionDrag('board');

  // When it is dragged to g3
  fireEvent.pointerMove(panel, target);
  fireEvent.pointerUp(panel, target);

  // Then it moves there, and only White's kingside castling goes
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/6R1/8/R3K3 w Qk - 0 1');
});

it('places a piece from the palette', () => {
  // Given the palette's black knight is pressed
  const { change, panel, target } = startPositionDrag('palette');

  // When it is dragged to g3
  fireEvent.pointerMove(panel, target);
  fireEvent.pointerUp(panel, target);

  // Then a black knight is added there
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/6n1/8/R3K2R w KQk - 0 1');
});

it('removes a piece dropped outside the board', () => {
  // Given the h1 rook is being dragged
  const { change, panel, target } = startPositionDrag('board');
  fireEvent.pointerMove(panel, target);

  // When it is dropped left of the board
  fireEvent.pointerUp(panel, { ...target, clientX: -1 });

  // Then it is removed
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/8/8/R3K3 w Qk - 0 1');
});

it('changes nothing when a piece is dropped back on its own square', () => {
  // Given the h1 rook is being dragged
  const { change, panel, pointer, target } = startPositionDrag('board');
  fireEvent.pointerMove(panel, target);
  expect(panel.setPointerCapture).toHaveBeenCalledWith(7);

  // When it is dragged back and dropped on h1
  fireEvent.pointerMove(panel, { ...pointer, ...H1 });
  fireEvent.pointerUp(panel, { ...pointer, ...H1 });

  // Then the position stays the same
  expect(change).not.toHaveBeenCalled();
});

it.each([
  { press: 'an empty square', at: G1 },
  { press: 'the right mouse button', at: { ...H1, button: 2 } },
])('has nothing to drag with $press', ({ at }) => {
  // Given a press that can't pick a piece up
  const { change, panel, target } = startPositionDrag('board', at);

  // When the pointer is dragged to g3
  fireEvent.pointerMove(panel, target);
  fireEvent.pointerUp(panel, target);

  // Then no drag starts and the position stays the same
  expectNoDrag(panel, change);
});

it('leaves a small movement to the tap handler', () => {
  // Given the h1 rook is pressed
  const { change, panel, pointer } = startPositionDrag('board');

  // When the pointer moves 2px and is released
  fireEvent.pointerMove(panel, { ...pointer, clientX: 27, clientY: 25 });
  fireEvent.pointerUp(panel, pointer);

  // Then no drag starts
  expectNoDrag(panel, change);
});

it('lets go when the button was released elsewhere before the drag started', () => {
  // Given the h1 rook is pressed
  const { change, panel, target } = startPositionDrag('board');

  // When the pointer comes back with no button held, then moves with one held
  fireEvent.pointerMove(panel, { ...target, buttons: 0 });
  fireEvent.pointerMove(panel, target);
  fireEvent.pointerUp(panel, target);

  // Then no drag starts
  expectNoDrag(panel, change);
});

it('keeps dragging when another pointer is released or cancelled', () => {
  // Given the h1 rook is being dragged
  const { change, panel, target } = startPositionDrag('board');
  fireEvent.pointerMove(panel, target);

  // When another pointer is released and cancelled
  fireEvent.pointerUp(panel, { ...target, pointerId: 8 });
  fireEvent.pointerCancel(panel, { ...target, pointerId: 8 });
  expect(change).not.toHaveBeenCalled();

  // Then the rook can still be dropped
  fireEvent.pointerUp(panel, target);
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/6R1/8/R3K3 w Qk - 0 1');
});

it('abandons a cancelled drag', () => {
  // Given the h1 rook is being dragged
  const { change, panel, target } = startPositionDrag('board');
  fireEvent.pointerMove(panel, target);

  // When the drag is cancelled before the release
  fireEvent.pointerCancel(panel, target);
  fireEvent.pointerUp(panel, target);

  // Then the position stays the same
  expect(change).not.toHaveBeenCalled();
});
