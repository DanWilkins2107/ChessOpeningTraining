import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { ROOK_ON_H5, ROOKS_HOME } from '../../../../tests-shared/rookPositions';
import { START_FEN } from '../../../../tests-shared/startPosition';
import { LoadedBoard } from './LoadedBoard';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../shared/Side/Side';

const settled = (fen: string) =>
  Object.assign(Promise.resolve(fen), { status: 'fulfilled', value: fen });

const EMPTY = '8/8/8/8/8/8/8/8';

const squareNames = () =>
  within(screen.getByRole('grid', { name: 'Chess board' }))
    .getAllByRole('row')
    .map((row) =>
      within(row)
        .getAllByRole('gridcell')
        .map((cell) => cell.getAttribute('aria-label'))
        .join(' '),
    );

const square = (name: string) => screen.getByRole('gridcell', { name });

const pieceImages = () => [
  ...document.querySelectorAll<HTMLImageElement>('.board-piece'),
];

const imageAt = (transform: string) =>
  pieceImages().find((image) => image.style.transform === transform);

const KING_ON_E1 = '8/8/8/8/8/8/8/4K3';
const KING_ON_E2 = '8/8/8/8/8/8/4K3/8';

const ROOKS_ON_THE_H_FILE = '4k3/8/8/7R/8/8/8/4K2R';

const AFTER_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1';
const AFTER_KNIGHTS_OUT =
  'rnbqkb1r/pppppppp/5n2/8/8/5N2/PPPPPPPP/RNBQKB1R w KQkq - 2 2';
const PAWN_ABOUT_TO_PROMOTE = '4k3/P7/8/8/8/8/8/4K3 w - - 0 1';
const BLACK_PAWN_ABOUT_TO_PROMOTE = '4k3/8/8/8/8/8/p7/4K3 b - - 0 1';
const PAWNS_FACE_OFF =
  'rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 2';
const EN_PASSANT_ON_F6 =
  'rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq f6 0 3';

const squaresMarked = (className: string) =>
  screen
    .getAllByRole('gridcell')
    .filter((cell) => cell.classList.contains(className))
    .map((cell) => cell.getAttribute('aria-label')?.split(',')[0]);

const squareStarting = (name: string) =>
  screen.getByRole('gridcell', { name: new RegExp(`^${name}`) });

const clickSquares = (...names: string[]) => {
  for (const name of names) {
    fireEvent.click(squareStarting(name));
  }
};

it('puts its children over the squares and under the pieces', () => {
  render(
    <LoadedBoard
      position={settled(KING_ON_E1)}
      orientation="white"
      animatePieces={false}
      showMoveHints={false}
    >
      <p>Overlay</p>
    </LoadedBoard>,
  );

  const overlay = screen.getByText('Overlay');
  expect(overlay.previousElementSibling).toBe(screen.getByRole('grid'));
  expect(overlay.nextElementSibling).toBe(pieceImages()[0]);
});

it('lays out rank 8 at the top from white', () => {
  // Given the board faces white

  // When it renders
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then rank 8 is the top row and the a-file is on the left
  expect(squareNames()).toEqual([
    'a8 b8 c8 d8 e8 f8 g8 h8',
    'a7 b7 c7 d7 e7 f7 g7 h7',
    'a6 b6 c6 d6 e6 f6 g6 h6',
    'a5 b5 c5 d5 e5 f5 g5 h5',
    'a4 b4 c4 d4 e4 f4 g4 h4',
    'a3 b3 c3 d3 e3 f3 g3 h3',
    'a2 b2 c2 d2 e2 f2 g2 h2',
    'a1 b1 c1 d1 e1 f1 g1 h1',
  ]);
});

it('lays out rank 1 at the top from black', () => {
  // Given the board faces black

  // When it renders
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="black"
      animatePieces
      showMoveHints
    />,
  );

  // Then rank 1 is the top row and the h-file is on the left
  expect(squareNames()).toEqual([
    'h1 g1 f1 e1 d1 c1 b1 a1',
    'h2 g2 f2 e2 d2 c2 b2 a2',
    'h3 g3 f3 e3 d3 c3 b3 a3',
    'h4 g4 f4 e4 d4 c4 b4 a4',
    'h5 g5 f5 e5 d5 c5 b5 a5',
    'h6 g6 f6 e6 d6 c6 b6 a6',
    'h7 g7 f7 e7 d7 c7 b7 a7',
    'h8 g8 f8 e8 d8 c8 b8 a8',
  ]);
});

it.each(['white', 'black'] as const)(
  'colours squares the same from %s',
  (orientation) => {
    // Given the board faces either side

    // When it renders
    render(
      <LoadedBoard
        position={settled(EMPTY)}
        orientation={orientation}
        animatePieces
        showMoveHints
      />,
    );

    // Then a1 and h8 are dark, and h1 and a8 are light
    for (const name of ['a1', 'h8']) {
      expect(square(name)).toHaveClass('board-square-dark');
    }
    for (const name of ['h1', 'a8']) {
      expect(square(name)).toHaveClass('board-square-light');
    }
  },
);

it('labels ranks on the left edge and files on the bottom edge from white', () => {
  // Given the board faces white

  // When it renders
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then only the left column shows ranks and only the bottom row shows files
  expect(square('a8')).toHaveTextContent(/^8$/);
  expect(square('a1')).toHaveTextContent(/^1a$/);
  expect(square('h1')).toHaveTextContent(/^h$/);
  expect(square('e4')).toHaveTextContent(/^$/);
});

it('labels ranks on the left edge and files on the bottom edge from black', () => {
  // Given the board faces black

  // When it renders
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="black"
      animatePieces
      showMoveHints
    />,
  );

  // Then the h-file carries the ranks and rank 8 carries the files
  expect(square('h1')).toHaveTextContent(/^1$/);
  expect(square('h8')).toHaveTextContent(/^8h$/);
  expect(square('a8')).toHaveTextContent(/^a$/);
  expect(square('e4')).toHaveTextContent(/^$/);
});

it('keeps edge labels out of the accessibility tree', () => {
  // Given a rendered board
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // When its labels are read
  const labels = square('a1').querySelectorAll('span');

  // Then each is hidden from assistive technology
  expect([...labels].map((label) => label.getAttribute('aria-hidden'))).toEqual(
    ['true', 'true'],
  );
});

it('announces the piece standing on a square', () => {
  // Given the starting position

  // When it renders
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then e1 names the king on it
  expect(square('e1, white king')).toBeInTheDocument();
});

it('announces an empty square by name alone', () => {
  // Given the starting position

  // When it renders
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then e4 names no piece
  expect(square('e4')).toBeInTheDocument();
});

it('shows each piece its own image', () => {
  // Given a lone white king

  // When it renders
  render(
    <LoadedBoard
      position={settled(KING_ON_E1)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then the board holds the white king artwork
  expect(pieceImages()[0]).toHaveAttribute(
    'src',
    expect.stringContaining('wK'),
  );
});

it('shows one image per piece and no more', () => {
  // Given the starting position

  // When it renders
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then the 32 men are all that is drawn
  expect(pieceImages()).toHaveLength(32);
});

it('keeps piece images out of the accessibility tree', () => {
  // Given the starting position, whose squares already announce their pieces

  // When it renders
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then the images add nothing for a screen reader to read
  expect(screen.queryAllByRole('img')).toEqual([]);
});

it('offsets a piece to its square from white', () => {
  // Given the board faces white

  // When a king on e1 renders
  render(
    <LoadedBoard
      position={settled(KING_ON_E1)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then it sits five files across and eight ranks down
  expect(pieceImages()[0].style.transform).toBe('translate(400%, 700%)');
});

it('offsets a piece to its square from black', () => {
  // Given the board faces black

  // When a king on e1 renders
  render(
    <LoadedBoard
      position={settled(KING_ON_E1)}
      orientation="black"
      animatePieces
      showMoveHints
    />,
  );

  // Then it sits four files across and on the top rank
  expect(pieceImages()[0].style.transform).toBe('translate(300%, 0%)');
});

it('moves a piece by its offset, so it slides rather than jumps', () => {
  // Given a king on e1
  const { rerender } = render(
    <LoadedBoard
      position={settled(KING_ON_E1)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );
  const before = pieceImages()[0];

  // When it steps up to e2
  rerender(
    <LoadedBoard
      position={settled(KING_ON_E2)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then the same image is still on the board
  expect(pieceImages()[0]).toBe(before);
});

it('offsets a moved piece to the square it arrived on', () => {
  // Given a king on e1
  const { rerender } = render(
    <LoadedBoard
      position={settled(KING_ON_E1)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // When it steps up to e2
  rerender(
    <LoadedBoard
      position={settled(KING_ON_E2)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then its offset is one rank higher
  expect(pieceImages()[0].style.transform).toBe('translate(400%, 600%)');
});

it('keeps a piece its own image across a run of moves', () => {
  // Given a rook on a1 and another on h1
  const { rerender } = render(
    <LoadedBoard
      position={settled(ROOKS_HOME)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );
  const fromA1 = imageAt('translate(0%, 700%)');

  // When the h1 rook goes to h5 and the a1 rook then follows it onto h1
  rerender(
    <LoadedBoard
      position={settled(ROOK_ON_H5)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );
  rerender(
    <LoadedBoard
      position={settled(ROOKS_ON_THE_H_FILE)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then h1 shows the rook that started on a1, not the one that left it
  expect(imageAt('translate(700%, 700%)')).toBe(fromA1);
});

it('announces the square a piece moved to', () => {
  // Given a king on e1
  const { rerender } = render(
    <LoadedBoard
      position={settled(KING_ON_E1)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // When it steps up to e2
  rerender(
    <LoadedBoard
      position={settled(KING_ON_E2)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then e2 names the king standing on it
  expect(square('e2, white king')).toBeInTheDocument();
});

it('keeps pieces on their own squares from black', () => {
  // Given the starting position

  // When it renders facing black
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      orientation="black"
      animatePieces
      showMoveHints
    />,
  );

  // Then the white king is still announced on e1
  expect(square('e1, white king')).toBeInTheDocument();
});

it('plays a clicked piece to a clicked legal square', () => {
  // Given the starting position with a move handler
  const onMove = vi.fn();
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={onMove}
    />,
  );

  // When the e2 pawn is clicked, then e4
  clickSquares('e2', 'e4');

  // Then the move is handed to the handler
  expect(onMove).toHaveBeenCalledExactlyOnceWith({ from: 'e2', to: 'e4' });
});

it('lets the side to move be black', () => {
  // Given black to move
  const onMove = vi.fn();
  render(
    <LoadedBoard
      position={settled(AFTER_E4)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={onMove}
    />,
  );

  // When the e7 pawn is clicked, then e5
  clickSquares('e7', 'e5');

  // Then black's move is handed over
  expect(onMove).toHaveBeenCalledExactlyOnceWith({ from: 'e7', to: 'e5' });
});

it('plays nothing when a target is clicked with no piece selected', () => {
  // Given the starting position with a move handler
  const onMove = vi.fn();
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={onMove}
    />,
  );

  // When e4 is clicked on its own
  clickSquares('e4');

  // Then no move is made
  expect(onMove).not.toHaveBeenCalled();
});

it('does not select a piece of the side not to move', () => {
  // Given white to move
  const onMove = vi.fn();
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={onMove}
    />,
  );

  // When the e7 pawn is clicked, then e5
  clickSquares('e7', 'e5');

  // Then no move is made
  expect(onMove).not.toHaveBeenCalled();
});

it('switches the selection to another clicked piece', () => {
  // Given the e2 pawn is selected
  const onMove = vi.fn();
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={onMove}
    />,
  );
  clickSquares('e2');

  // When the d2 pawn is clicked, then d4
  clickSquares('d2', 'd4');

  // Then the d-pawn moves
  expect(onMove).toHaveBeenCalledExactlyOnceWith({ from: 'd2', to: 'd4' });
});

it('deselects on a click that is not a legal target', () => {
  // Given the e2 pawn is selected
  const onMove = vi.fn();
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={onMove}
    />,
  );
  clickSquares('e2');

  // When e5 is clicked, then e4
  clickSquares('e5', 'e4');

  // Then no move is made
  expect(onMove).not.toHaveBeenCalled();
});

it('clears the selection once a move is played', () => {
  // Given e2-e4 has just been played, with the position not yet updated
  const onMove = vi.fn();
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={onMove}
    />,
  );
  clickSquares('e2', 'e4');

  // When e4 is clicked again
  clickSquares('e4');

  // Then no second move is made
  expect(onMove).toHaveBeenCalledOnce();
});

it('clears the selection when the position changes', () => {
  // Given the e2 pawn is selected
  const onMove = vi.fn();
  const { rerender } = render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={onMove}
    />,
  );
  clickSquares('e2');

  // When a new position arrives with white to move
  rerender(
    <LoadedBoard
      position={settled(AFTER_KNIGHTS_OUT)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={onMove}
    />,
  );

  // Then no hints remain, and clicking e4 makes no move
  expect(squaresMarked('board-square-selected')).toEqual([]);
  expect(squaresMarked('board-square-target')).toEqual([]);
  clickSquares('e4');
  expect(onMove).not.toHaveBeenCalled();
});

it('ignores clicks without a move handler', () => {
  // Given a board with no move handler
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
    />,
  );

  // When e2 is clicked, then e4
  clickSquares('e2', 'e4');

  // Then the position is unchanged
  expect(square('e2, white pawn')).toBeInTheDocument();
});

it('tints the square of a selected piece', () => {
  // Given the starting position with a move handler
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={vi.fn()}
    />,
  );

  // When the e2 pawn is clicked
  clickSquares('e2');

  // Then e2 alone is tinted
  expect(squaresMarked('board-square-selected')).toEqual(['e2']);
});

it('tints a selected piece that has no legal moves', () => {
  // Given the starting position with a move handler
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={vi.fn()}
    />,
  );

  // When the boxed-in a1 rook is clicked
  clickSquares('a1');

  // Then a1 is tinted with nowhere to go
  expect(squaresMarked('board-square-selected')).toEqual(['a1']);
  expect(squaresMarked('board-square-target')).toEqual([]);
});

it.each(['e4', 'e7'])('shows no hints after clicking %s', (name) => {
  // Given white to move
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={vi.fn()}
    />,
  );

  // When an empty square or a black piece is clicked
  clickSquares(name);

  // Then nothing is tinted or marked
  expect(squaresMarked('board-square-selected')).toEqual([]);
  expect(squaresMarked('board-square-target')).toEqual([]);
});

it('dots the empty squares a selected piece can move to', () => {
  // Given the starting position with a move handler
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={vi.fn()}
    />,
  );

  // When the e2 pawn is clicked
  clickSquares('e2');

  // Then e3 and e4 carry a dot
  expect(squaresMarked('board-square-target')).toEqual(['e4', 'e3']);
});

it('rings a piece that can be captured, and dots the rest', () => {
  // Given a white pawn on e4 facing a black pawn on d5
  render(
    <LoadedBoard
      position={settled(PAWNS_FACE_OFF)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={vi.fn()}
    />,
  );

  // When the e4 pawn is clicked
  clickSquares('e4');

  // Then d5 is ringed and e5 dotted
  expect(squaresMarked('board-square-capture')).toEqual(['d5']);
  expect(squaresMarked('board-square-target')).toEqual(['e5']);
});

it('dots an en passant capture, since its square is empty', () => {
  // Given a white pawn on e5 that can take f5 en passant
  render(
    <LoadedBoard
      position={settled(EN_PASSANT_ON_F6)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={vi.fn()}
    />,
  );

  // When the e5 pawn is clicked
  clickSquares('e5');

  // Then f6 is dotted alongside e6
  expect(squaresMarked('board-square-target')).toEqual(['e6', 'f6']);
  expect(squaresMarked('board-square-capture')).toEqual([]);
});

it('clears hints once a move is played', () => {
  // Given the e2 pawn is selected
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={vi.fn()}
    />,
  );
  clickSquares('e2');

  // When it is played to e4
  clickSquares('e4');

  // Then no hints remain
  expect(squaresMarked('board-square-selected')).toEqual([]);
  expect(squaresMarked('board-square-target')).toEqual([]);
});

it('clears hints on a deselecting click', () => {
  // Given the e2 pawn is selected
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
      onMove={vi.fn()}
    />,
  );
  clickSquares('e2');

  // When e5 is clicked
  clickSquares('e5');

  // Then no hints remain
  expect(squaresMarked('board-square-selected')).toEqual([]);
  expect(squaresMarked('board-square-target')).toEqual([]);
});

it('gives a square without hints only its colour classes', () => {
  // Given the starting position

  // When it renders
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
    />,
  );

  // Then e4 carries nothing but its base and colour classes
  expect(square('e4')).toHaveAttribute(
    'class',
    'board-square board-square-light',
  );
});

const pressOn = (name: string, key: string) =>
  fireEvent.keyDown(squareStarting(name), { key });

const tabStops = () =>
  screen
    .getAllByRole('gridcell')
    .filter((cell) => cell.tabIndex !== -1)
    .map((cell) => cell.getAttribute('aria-label'));

const focusedSquare = () => document.activeElement?.getAttribute('aria-label');

it('leaves a board without a move handler out of the tab order', () => {
  // Given a board with no move handler

  // When it renders
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then no square can be focused or selected
  for (const cell of screen.getAllByRole('gridcell')) {
    expect(cell).not.toHaveAttribute('tabindex');
    expect(cell).not.toHaveAttribute('aria-selected');
  }
});

it('makes the top-left square the one tab stop', () => {
  // Given a board with a move handler

  // When it renders facing black
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="black"
      animatePieces
      showMoveHints
      onMove={vi.fn()}
    />,
  );

  // Then only h1 is reached by Tab
  expect(tabStops()).toEqual(['h1']);
});

it.each([
  ['ArrowRight', 'e5'],
  ['ArrowLeft', 'c5'],
  ['ArrowUp', 'd6'],
  ['ArrowDown', 'd4'],
])('moves focus with %s from white', (key, target) => {
  // Given the board faces white
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="white"
      animatePieces
      showMoveHints
      onMove={vi.fn()}
    />,
  );

  // When the key is pressed on d5
  pressOn('d5', key);

  // Then the neighbouring square has focus
  expect(focusedSquare()).toBe(target);
});

it('moves focus as the board faces, from black', () => {
  // Given the board faces black
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="black"
      animatePieces
      showMoveHints
      onMove={vi.fn()}
    />,
  );

  // When up then right are pressed on d5
  pressOn('d5', 'ArrowUp');
  pressOn('d4', 'ArrowRight');

  // Then focus goes toward rank 1 and the a-file
  expect(focusedSquare()).toBe('c4');
});

it.each([
  ['a8', 'ArrowUp'],
  ['a8', 'ArrowLeft'],
  ['h1', 'ArrowDown'],
  ['h1', 'ArrowRight'],
])('keeps focus on %s when %s runs off the board', (name, key) => {
  // Given the board faces white
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="white"
      animatePieces
      showMoveHints
      onMove={vi.fn()}
    />,
  );

  // When the key points off the edge
  pressOn(name, key);

  // Then focus stays put
  expect(focusedSquare()).toBe(name);
});

it('moves the tab stop to the focused square', () => {
  // Given a board with a move handler
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="white"
      animatePieces
      showMoveHints
      onMove={vi.fn()}
    />,
  );

  // When focus moves from a8 to b8
  pressOn('a8', 'ArrowRight');

  // Then b8 is now the one tab stop
  expect(tabStops()).toEqual(['b8']);
});

it('stops arrow keys scrolling the page', () => {
  // Given a board with a move handler
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="white"
      animatePieces
      showMoveHints
      onMove={vi.fn()}
    />,
  );

  // When an arrow key is pressed
  const unhandled = pressOn('d5', 'ArrowDown');

  // Then its default is prevented
  expect(unhandled).toBe(false);
});

it('leaves other keys alone', () => {
  // Given a board with a move handler
  render(
    <LoadedBoard
      position={settled(EMPTY)}
      orientation="white"
      animatePieces
      showMoveHints
      onMove={vi.fn()}
    />,
  );

  // When a key the board does not use is pressed
  const unhandled = pressOn('d5', 'Tab');

  // Then its default goes ahead
  expect(unhandled).toBe(true);
});

it.each(['Enter', ' '])('plays a move with %j', (key) => {
  // Given the starting position with a move handler
  const onMove = vi.fn();
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      orientation="white"
      animatePieces
      showMoveHints
      onMove={onMove}
    />,
  );

  // When the key is pressed on e2, then e4
  pressOn('e2', key);
  const unhandled = pressOn('e4', key);

  // Then the move is handed over, without the key's own default
  expect(onMove).toHaveBeenCalledExactlyOnceWith({ from: 'e2', to: 'e4' });
  expect(unhandled).toBe(false);
});

it('shows hints for a piece picked with the keyboard', () => {
  // Given the starting position with a move handler
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      orientation="white"
      animatePieces
      showMoveHints
      onMove={vi.fn()}
    />,
  );

  // When Enter is pressed on e2
  pressOn('e2', 'Enter');

  // Then e2 is tinted and its targets dotted
  expect(squaresMarked('board-square-selected')).toEqual(['e2']);
  expect(squaresMarked('board-square-target')).toEqual(['e4', 'e3']);
});

it('marks the selected square selected and no other', () => {
  // Given the starting position with a move handler
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      orientation="white"
      animatePieces
      showMoveHints
      onMove={vi.fn()}
    />,
  );

  // When e2 is clicked
  clickSquares('e2');

  // Then e2 alone is selected
  const selected = screen
    .getAllByRole('gridcell')
    .filter((cell) => cell.getAttribute('aria-selected') === 'true');
  expect(selected).toEqual([square('e2, white pawn')]);
  expect(square('e4')).toHaveAttribute('aria-selected', 'false');
});

it('slides pieces when animation is on', () => {
  // Given animation is on

  // When a king renders
  render(
    <LoadedBoard
      position={settled(KING_ON_E1)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then it keeps its slide
  expect(pieceImages()[0]).not.toHaveClass('board-piece-still');
});

it('keeps pieces still when animation is off', () => {
  // Given animation is off

  // When a king renders
  render(
    <LoadedBoard
      position={settled(KING_ON_E1)}
      orientation="white"
      animatePieces={false}
      showMoveHints
    />,
  );

  // Then it moves without sliding
  expect(pieceImages()[0]).toHaveClass('board-piece-still');
});

const BOARD_LEFT = 100;
const BOARD_TOP = 50;

const boardElement = () =>
  screen.getByRole('grid', { name: 'Chess board' }).parentElement!;

beforeEach(() => {
  // mock-reason: jsdom lays nothing out, so the board has no size to drop onto.
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(
    new DOMRect(BOARD_LEFT, BOARD_TOP, 800, 800),
  );
  // jsdom has no pointer capture; the stub records the board asking for it.
  HTMLElement.prototype.setPointerCapture = vi.fn();
});

type Point = { clientX: number; clientY: number };

const centreOf = (name: string, orientation: Side = Side.White): Point => {
  const column = 'abcdefgh'.indexOf(name[0]);
  const row = 8 - Number(name[1]);
  const [x, y] =
    orientation === Side.White ? [column, row] : [7 - column, 7 - row];
  return {
    clientX: BOARD_LEFT + x * 100 + 50,
    clientY: BOARD_TOP + y * 100 + 50,
  };
};

const POINTER = { pointerId: 7 };

const pressAt = (point: Point) =>
  fireEvent.pointerDown(boardElement(), { ...POINTER, ...point });
const moveTo = (point: Point) =>
  fireEvent.pointerMove(boardElement(), { ...POINTER, ...point });
const releaseAt = (point: Point) =>
  fireEvent.pointerUp(boardElement(), { ...POINTER, ...point });

const drag = (from: Point, to: Point) => {
  pressAt(from);
  moveTo(to);
  releaseAt(to);
};

const draggedPieces = () =>
  pieceImages().filter((image) =>
    image.classList.contains('board-piece-dragged'),
  );

const renderPlayable = (onMove = vi.fn()) =>
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      orientation="white"
      animatePieces
      showMoveHints
      onMove={onMove}
    />,
  );

it('plays a piece dragged onto a legal square', () => {
  // Given the starting position with a move handler
  const onMove = vi.fn();
  renderPlayable(onMove);

  // When the e2 pawn is dragged to e4
  drag(centreOf('e2'), centreOf('e4'));

  // Then the move is handed to the handler
  expect(onMove).toHaveBeenCalledExactlyOnceWith({ from: 'e2', to: 'e4' });
});

it('reads drop squares as the board faces, from black', () => {
  // Given black to move on a board facing black
  const onMove = vi.fn();
  render(
    <LoadedBoard
      position={settled(AFTER_E4)}
      orientation="black"
      animatePieces
      showMoveHints
      onMove={onMove}
    />,
  );

  // When the e7 pawn is dragged to e5
  drag(centreOf('e7', 'black'), centreOf('e5', 'black'));

  // Then black's move is handed over
  expect(onMove).toHaveBeenCalledExactlyOnceWith({ from: 'e7', to: 'e5' });
});

it('shows hints for a pressed piece before it moves', () => {
  // Given the starting position with a move handler
  renderPlayable();

  // When the e2 pawn is pressed
  pressAt(centreOf('e2'));

  // Then e2 is tinted and its targets dotted
  expect(squaresMarked('board-square-selected')).toEqual(['e2']);
  expect(squaresMarked('board-square-target')).toEqual(['e4', 'e3']);
});

it('keeps the hints on while a piece is dragged', () => {
  // Given the e2 pawn is pressed
  renderPlayable();
  pressAt(centreOf('e2'));

  // When it is dragged over e5
  moveTo(centreOf('e5'));

  // Then e2 is still tinted and its targets dotted
  expect(squaresMarked('board-square-selected')).toEqual(['e2']);
  expect(squaresMarked('board-square-target')).toEqual(['e4', 'e3']);
});

it('centres a dragged piece on the pointer', () => {
  // Given the e2 pawn is pressed
  renderPlayable();
  pressAt(centreOf('e2'));

  // When the pointer moves to 333px across and 222px down the board
  moveTo({ clientX: BOARD_LEFT + 333, clientY: BOARD_TOP + 222 });

  // Then only that pawn is lifted, with its middle under the pointer
  expect(draggedPieces()).toEqual([
    imageAt('translate(calc(var(--drag-x) - 50%), calc(var(--drag-y) - 50%))'),
  ]);
  expect(boardElement().style.getPropertyValue('--drag-x')).toBe('333px');
  expect(boardElement().style.getPropertyValue('--drag-y')).toBe('222px');
});

it('keeps a lifted piece under the pointer as it moves on', () => {
  // Given the e2 pawn is being dragged
  renderPlayable();
  pressAt(centreOf('e2'));
  moveTo(centreOf('e4'));

  // When the pointer moves on to 555px across and 111px down the board
  moveTo({ clientX: BOARD_LEFT + 555, clientY: BOARD_TOP + 111 });

  // Then the board carries the new position
  expect(boardElement().style.getPropertyValue('--drag-x')).toBe('555px');
  expect(boardElement().style.getPropertyValue('--drag-y')).toBe('111px');
});

it('leaves a piece in place while the pointer has barely moved', () => {
  // Given the e2 pawn is pressed
  renderPlayable();
  pressAt(centreOf('e2'));

  // When the pointer wobbles 3px
  const { clientX, clientY } = centreOf('e2');
  moveTo({ clientX: clientX + 3, clientY });

  // Then nothing is lifted
  expect(draggedPieces()).toEqual([]);
  expect(boardElement().setPointerCapture).not.toHaveBeenCalled();
});

it('lifts a piece once the pointer has moved 4px', () => {
  // Given the e2 pawn is pressed
  renderPlayable();
  pressAt(centreOf('e2'));

  // When the pointer moves 4px
  const { clientX, clientY } = centreOf('e2');
  moveTo({ clientX, clientY: clientY + 4 });

  // Then the pawn is lifted and the board holds on to the pointer
  expect(draggedPieces()).toHaveLength(1);
  expect(boardElement().setPointerCapture).toHaveBeenCalledWith(7);
});

it('keeps a lifted piece following the pointer back near its square', () => {
  // Given the e2 pawn is being dragged
  renderPlayable();
  pressAt(centreOf('e2'));
  moveTo(centreOf('e4'));

  // When the pointer comes back to 1px from where it was pressed
  const { clientX, clientY } = centreOf('e2');
  moveTo({ clientX: clientX + 1, clientY });

  // Then the pawn is still under the pointer
  expect(draggedPieces()).toHaveLength(1);
  expect(boardElement().style.getPropertyValue('--drag-x')).toBe('451px');
});

it.each([
  ['an illegal square', centreOf('e5')],
  ['past the right edge', { clientX: BOARD_LEFT + 850, clientY: BOARD_TOP }],
  ['below the board', { clientX: BOARD_LEFT + 450, clientY: BOARD_TOP + 850 }],
])('sends a piece dropped on %s home', (_where, point) => {
  // Given the e2 pawn is being dragged
  const onMove = vi.fn();
  renderPlayable(onMove);

  // When it is released there
  drag(centreOf('e2'), point);

  // Then no move is made, and the pawn is back on e2 with no hints
  expect(onMove).not.toHaveBeenCalled();
  expect(draggedPieces()).toEqual([]);
  expect(imageAt('translate(400%, 600%)')).toBeDefined();
  expect(squaresMarked('board-square-selected')).toEqual([]);
});

it('sends a piece home still selected when the drag is cancelled', () => {
  // Given the e2 pawn is being dragged over e4
  const onMove = vi.fn();
  renderPlayable(onMove);
  pressAt(centreOf('e2'));
  moveTo(centreOf('e4'));

  // When the browser cancels the pointer
  fireEvent.pointerCancel(boardElement(), POINTER);

  // Then no move is made, and the pawn is back on e2, still selected
  expect(onMove).not.toHaveBeenCalled();
  expect(draggedPieces()).toEqual([]);
  expect(squaresMarked('board-square-selected')).toEqual(['e2']);
});

it('keeps a piece dropped on its own square picked up for a click', () => {
  // Given the e2 pawn is dragged away and back to e2
  const onMove = vi.fn();
  renderPlayable(onMove);
  pressAt(centreOf('e2'));
  moveTo(centreOf('e4'));
  releaseAt(centreOf('e2'));

  // When e4 is clicked
  clickSquares('e4');

  // Then the pawn goes there
  expect(onMove).toHaveBeenCalledExactlyOnceWith({ from: 'e2', to: 'e4' });
});

it('leaves a press and release without a drag to the click', () => {
  // Given the starting position with a move handler
  const onMove = vi.fn();
  renderPlayable(onMove);

  // When e2 is pressed and the pointer lets go over e4 without dragging
  pressAt(centreOf('e2'));
  releaseAt(centreOf('e4'));

  // Then no move is made
  expect(onMove).not.toHaveBeenCalled();
});

it('plays a click move through the whole pointer sequence', () => {
  // Given the starting position with a move handler
  const onMove = vi.fn();
  renderPlayable(onMove);

  // When e2 and then e4 are each pressed, released and clicked
  for (const name of ['e2', 'e4']) {
    pressAt(centreOf(name));
    releaseAt(centreOf(name));
    clickSquares(name);
  }

  // Then the move is handed over once
  expect(onMove).toHaveBeenCalledExactlyOnceWith({ from: 'e2', to: 'e4' });
});

it.each(['e4', 'e7'])('does not lift a pressed %s', (name) => {
  // Given the e2 pawn is selected
  renderPlayable();
  clickSquares('e2');

  // When an empty square or a black piece is pressed and dragged
  pressAt(centreOf(name));
  moveTo(centreOf('d4'));

  // Then nothing is lifted and e2 stays selected
  expect(draggedPieces()).toEqual([]);
  expect(squaresMarked('board-square-selected')).toEqual(['e2']);
});

it('ignores a pointer moving over the board without a press', () => {
  // Given the starting position with a move handler
  renderPlayable();

  // When the pointer passes over it
  moveTo(centreOf('e4'));

  // Then nothing is lifted
  expect(draggedPieces()).toEqual([]);
});

it('ignores dragging without a move handler', () => {
  // Given a board with no move handler
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
    />,
  );

  // When the e2 pawn is dragged
  pressAt(centreOf('e2'));
  moveTo(centreOf('e4'));

  // Then nothing is lifted or selected
  expect(draggedPieces()).toEqual([]);
  expect(squaresMarked('board-square-selected')).toEqual([]);
});

it('stops touch scrolling on a board that takes moves', () => {
  // Given a board with a move handler

  // When it renders
  renderPlayable();

  // Then it claims touches for itself
  expect(boardElement()).toHaveClass('board-interactive');
});

it('lets touches scroll past a board that takes no moves', () => {
  // Given a board with no move handler

  // When it renders
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints
      orientation="white"
    />,
  );

  // Then touches are left to the page
  expect(boardElement()).not.toHaveClass('board-interactive');
});

it('gives a resting, sliding piece only its base class', () => {
  // Given animation is on

  // When a king renders, not being dragged
  render(
    <LoadedBoard
      position={settled(KING_ON_E1)}
      orientation="white"
      animatePieces
      showMoveHints
    />,
  );

  // Then it carries nothing but the base class
  expect(pieceImages()[0]).toHaveAttribute('class', 'board-piece');
});

it('tints a selected piece without dots or rings when hints are off', () => {
  // Given hints are off, with a white pawn on e4 facing a black pawn on d5
  render(
    <LoadedBoard
      position={settled(PAWNS_FACE_OFF)}
      animatePieces
      showMoveHints={false}
      orientation="white"
      onMove={vi.fn()}
    />,
  );

  // When the e4 pawn is clicked
  clickSquares('e4');

  // Then e4 is tinted and nothing else is marked
  expect(squaresMarked('board-square-selected')).toEqual(['e4']);
  expect(squaresMarked('board-square-target')).toEqual([]);
  expect(squaresMarked('board-square-capture')).toEqual([]);
});

it.each(['e4', 'e7'])('tints nothing on %s when hints are off', (name) => {
  // Given hints are off, with white to move and the a1 rook selected
  render(
    <LoadedBoard
      position={settled(AFTER_KNIGHTS_OUT)}
      animatePieces
      showMoveHints={false}
      orientation="white"
      onMove={vi.fn()}
    />,
  );
  clickSquares('a1');

  // When an empty square or a black piece is clicked
  clickSquares(name);

  // Then nothing is tinted
  expect(squaresMarked('board-square-selected')).toEqual([]);
});

it('still selects and plays moves when hints are off', () => {
  // Given hints are off
  const onMove = vi.fn();
  render(
    <LoadedBoard
      position={settled(START_FEN)}
      animatePieces
      showMoveHints={false}
      orientation="white"
      onMove={onMove}
    />,
  );

  // When the e2 pawn is clicked, then e4
  clickSquares('e2');
  expect(square('e2, white pawn')).toHaveAttribute('aria-selected', 'true');
  clickSquares('e4');

  // Then the move is handed over
  expect(onMove).toHaveBeenCalledExactlyOnceWith({ from: 'e2', to: 'e4' });
});

const choice = (name: string) =>
  screen.getByRole('button', { name: `Promote to ${name}` });

const choiceButtons = () =>
  within(screen.getByRole('dialog', { name: 'Promote pawn' })).getAllByRole(
    'button',
  );

const renderPromotion = (onMove = vi.fn(), orientation: Side = Side.White) =>
  render(
    <LoadedBoard
      position={settled(PAWN_ABOUT_TO_PROMOTE)}
      orientation={orientation}
      animatePieces
      showMoveHints
      onMove={onMove}
    />,
  );

it('holds a promoting move back until a piece is picked', () => {
  // Given a white pawn on a7
  const onMove = vi.fn();
  renderPromotion(onMove);

  // When it is clicked, then a8
  clickSquares('a7', 'a8');

  // Then no move is made, the pawn waits on a8, and the picker opens
  expect(onMove).not.toHaveBeenCalled();
  expect(square('a8, white pawn')).toBeInTheDocument();
  expect(square('a7')).toBeInTheDocument();
  expect(imageAt('translate(0%, 0%)')).toBeDefined();
  expect(
    choiceButtons().map((button) => button.getAttribute('aria-label')),
  ).toEqual([
    'Promote to queen',
    'Promote to rook',
    'Promote to bishop',
    'Promote to knight',
  ]);
});

it('washes out the board behind a bar of choices', () => {
  // Given a white pawn on a7
  const { container } = renderPromotion();

  // When it is played to a8
  clickSquares('a7', 'a8');

  // Then the picker covers the board, its choices in one bar
  const picker = screen.getByRole('dialog', { name: 'Promote pawn' });
  expect(picker.parentElement).toBe(container.querySelector('.board'));
  expect(picker).toHaveClass('promotion-picker');
  expect(choice('queen').parentElement).toHaveClass('promotion-picker-bar');
  expect(choice('knight').parentElement).toBe(choice('queen').parentElement);
});

it('shows white choices for a white pawn', () => {
  // Given a white pawn on a7
  renderPromotion();

  // When it is played to a8
  clickSquares('a7', 'a8');

  // Then the knight choice is a white knight
  expect(choice('knight').querySelector('img')).toHaveAttribute(
    'src',
    PIECES.N.image,
  );
});

it('shows black choices for a black pawn', () => {
  // Given a black pawn on a2
  render(
    <LoadedBoard
      position={settled(BLACK_PAWN_ABOUT_TO_PROMOTE)}
      orientation="white"
      animatePieces
      showMoveHints
      onMove={vi.fn()}
    />,
  );

  // When it is played to a1
  clickSquares('a2', 'a1');

  // Then the knight choice is a black knight
  expect(choice('knight').querySelector('img')).toHaveAttribute(
    'src',
    PIECES.n.image,
  );
});

it('moves focus to the queen when the picker opens', () => {
  // Given a white pawn on a7
  renderPromotion();

  // When it is played to a8
  clickSquares('a7', 'a8');

  // Then the queen choice has focus
  expect(choice('queen')).toHaveFocus();
});

it('promotes to the picked piece', () => {
  // Given the picker is open for a7 to a8
  const onMove = vi.fn();
  renderPromotion(onMove);
  clickSquares('a7', 'a8');

  // When the knight is picked
  fireEvent.click(choice('knight'));

  // Then the move promotes to a knight and the picker closes
  expect(onMove).toHaveBeenCalledExactlyOnceWith({
    from: 'a7',
    to: 'a8',
    promotion: 'n',
  });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

it('cancels the promotion on Escape', () => {
  // Given the picker is open
  const onMove = vi.fn();
  renderPromotion(onMove);
  clickSquares('a7', 'a8');

  // When Escape is pressed
  fireEvent.keyDown(choice('queen'), { key: 'Escape' });

  // Then the picker closes with no move, the pawn back on a7 and not selected
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(onMove).not.toHaveBeenCalled();
  expect(square('a7, white pawn')).toBeInTheDocument();
  expect(squaresMarked('board-square-selected')).toEqual([]);
});

it('keeps the picker open on other keys', () => {
  // Given the picker is open
  renderPromotion();
  clickSquares('a7', 'a8');

  // When Tab is pressed
  fireEvent.keyDown(choice('queen'), { key: 'Tab' });

  // Then the picker stays open
  expect(screen.getByRole('dialog')).toBeInTheDocument();
});

it('cancels the promotion on a click outside the picker', () => {
  // Given the picker is open
  const onMove = vi.fn();
  renderPromotion(onMove);
  clickSquares('a7', 'a8');

  // When the page around it is clicked
  fireEvent.click(document.querySelector('.promotion-picker-backdrop')!);

  // Then the picker closes with no move
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(onMove).not.toHaveBeenCalled();
});

it('cancels the promotion when the position changes', () => {
  // Given the picker is open
  const onMove = vi.fn();
  const { rerender } = renderPromotion(onMove);
  clickSquares('a7', 'a8');

  // When a new position arrives
  rerender(
    <LoadedBoard
      position={settled(START_FEN)}
      orientation="white"
      animatePieces
      showMoveHints
      onMove={onMove}
    />,
  );

  // Then the picker closes with no move
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(onMove).not.toHaveBeenCalled();
});

it('does not pick up the piece beneath a pressed choice', () => {
  // Given the picker is open
  renderPromotion();
  clickSquares('a7', 'a8');

  // When the rook choice is pressed at the white king's square
  fireEvent.pointerDown(choice('rook'), { ...POINTER, ...centreOf('e1') });

  // Then the king is not selected
  expect(squaresMarked('board-square-selected')).toEqual([]);
});

it('opens the picker for a pawn dragged onto the last rank', () => {
  // Given a white pawn on a7
  const onMove = vi.fn();
  renderPromotion(onMove);

  // When it is dragged to a8
  drag(centreOf('a7'), centreOf('a8'));

  // Then no move is made, the pawn waits on a8, and the picker opens
  expect(onMove).not.toHaveBeenCalled();
  expect(draggedPieces()).toEqual([]);
  expect(imageAt('translate(0%, 0%)')).toBeDefined();
  expect(choice('queen')).toBeInTheDocument();
});
