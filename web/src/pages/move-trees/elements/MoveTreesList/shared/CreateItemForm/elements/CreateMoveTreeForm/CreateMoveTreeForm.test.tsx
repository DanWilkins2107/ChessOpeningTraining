import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { START_FEN } from '../../../../../../../../tests-shared/startPosition';
import { CreateMoveTreeForm } from './CreateMoveTreeForm';

const ROOK_ENDING = '4k3/8/8/8/8/8/8/R3K3 w Q - 0 1';

beforeEach(() => {
  // mock-reason: unit tests have no server, and the save's result isn't used.
  vi.spyOn(window, 'fetch').mockReturnValue(new Promise(() => {}));
  render(
    <QueryClientProvider client={new QueryClient()}>
      <CreateMoveTreeForm
        parentFolder={null}
        onCreated={() => {}}
        onCancel={() => {}}
      />
    </QueryClientProvider>,
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

const pickRadio = (name: string) =>
  fireEvent.click(screen.getByRole('radio', { name }));

const typeIn = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

const shownSquare = (name: string) => screen.queryByRole('gridcell', { name });

const tapButton = (name: string) =>
  fireEvent.click(screen.getByRole('button', { name }));

const pressCreate = () => tapButton('Create tree');

const tapSquare = (name: string) =>
  fireEvent.click(screen.getByRole('gridcell', { name }));

const savedBody = async () => {
  await vi.waitFor(() => expect(window.fetch).toHaveBeenCalled());
  return JSON.parse(String(vi.mocked(window.fetch).mock.calls[0][1]?.body));
};

it('saves without reloading the page', () => {
  // Given the form with a name typed in
  typeIn('Name', 'Dutch');

  // When it is submitted
  const reloads = fireEvent.submit(
    screen.getByLabelText('Name').closest('form')!,
  );

  // Then the browser's own submit is stopped
  expect(reloads).toBe(false);
});

it('starts from the standard position, seen from the side picked', async () => {
  // Given the form with a name, showing the standard position
  typeIn('Name', 'Dutch');
  expect(screen.getByRole('radio', { name: 'Standard' })).toBeChecked();
  expect(screen.queryByLabelText('FEN')).not.toBeInTheDocument();
  expect(screen.getAllByRole('gridcell')[0]).toHaveAccessibleName(
    'a8, black rook',
  );

  // When Black is picked and the tree created
  pickRadio('Black');
  expect(screen.getAllByRole('gridcell')[0]).toHaveAccessibleName(
    'h1, white rook',
  );
  pressCreate();

  // Then no start position is sent
  expect(await savedBody()).toEqual({
    folder_id: null,
    name: 'Dutch',
    side: 'black',
  });
});

it('starts from a FEN, shown on the board and tidied when saved', async () => {
  // Given a FEN that allows castling its pieces rule out
  typeIn('Name', 'Rook endings');
  pickRadio('Use a FEN');
  typeIn('FEN', ` ${ROOK_ENDING.replace(' Q ', ' KQkq ')} `);
  expect(shownSquare('a1, white rook')).toBeInTheDocument();
  expect(shownSquare('h1')).toBeInTheDocument();

  // When the tree is created
  pressCreate();

  // Then it is sent without that castling
  expect(await savedBody()).toMatchObject({ start_fen: ROOK_ENDING });
});

it('saves the standard position typed as a FEN as the standard start', async () => {
  // Given the standard position typed as a FEN
  typeIn('Name', 'Dutch');
  pickRadio('Use a FEN');
  typeIn('FEN', ` ${START_FEN} `);

  // When the tree is created
  pressCreate();

  // Then no start position is sent
  expect(await savedBody()).not.toHaveProperty('start_fen');
});

it('refuses a FEN that is not valid until it is changed', () => {
  // Given a valid FEN edited into one that isn't
  typeIn('Name', 'Rook endings');
  pickRadio('Use a FEN');
  typeIn('FEN', ROOK_ENDING);
  typeIn('FEN', '4k3/8 w');

  // When the tree is created
  pressCreate();

  // Then it isn't saved, the FEN is ready to fix, and the board still shows
  // the last position
  expect(screen.getByLabelText('FEN')).toHaveFocus();
  expect(window.fetch).not.toHaveBeenCalled();
  expect(screen.getByLabelText('FEN')).toHaveAccessibleDescription(
    'Please enter a valid FEN.',
  );
  expect(shownSquare('a1, white rook')).toBeInTheDocument();

  // When the FEN is changed
  typeIn('FEN', '4k3/8 w -');

  // Then the error goes
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('keeps the FEN, without its error, while Standard is picked', () => {
  // Given a FEN refused for missing a king
  const noWhiteKing = '4k3/8/8/8/8/8/8/R7 w - - 0 1';
  typeIn('Name', 'Rook endings');
  pickRadio('Use a FEN');
  typeIn('FEN', noWhiteKing);
  pressCreate();
  expect(screen.getByRole('alert')).toHaveTextContent('White needs one king.');

  // When Standard is picked
  pickRadio('Standard');

  // Then the board shows the standard position
  expect(shownSquare('e1, white king')).toBeInTheDocument();

  // When the FEN is picked again
  pickRadio('Use a FEN');

  // Then it is as it was, on the board too, with no error
  expect(screen.getByLabelText('FEN')).toHaveValue(noWhiteKing);
  expect(shownSquare('e1')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('starts from a position set up on the board', async () => {
  // Given the standard board
  typeIn('Name', 'King pawn');
  pickRadio('Set up a position');

  // When a pawn is moved and the tree created
  tapSquare('e2, white pawn');
  tapSquare('e4');
  pressCreate();

  // Then White still moves first
  expect(await savedBody()).toMatchObject({
    start_fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1',
  });
});

it('moves a tapped piece to the next square tapped', () => {
  // Given a piece tapped on the board
  pickRadio('Set up a position');
  tapSquare('e2, white pawn');

  // When another square is tapped
  tapSquare('e4');

  // Then the piece moves there, and nothing is left selected
  expect(shownSquare('e4, white pawn')).toBeInTheDocument();
  tapSquare('e2');
  expect(shownSquare('e4, white pawn')).toBeInTheDocument();
});

it('lets go of a piece tapped twice', () => {
  // Given a piece tapped twice
  pickRadio('Set up a position');
  tapSquare('e2, white pawn');
  tapSquare('e2, white pawn');

  // When another square is tapped
  tapSquare('e4');

  // Then the piece stays where it was
  expect(shownSquare('e2, white pawn')).toBeInTheDocument();
});

it('starts from pieces placed on an empty board', async () => {
  // Given an empty board
  typeIn('Name', 'Rook endings');
  pickRadio('Set up a position');
  tapButton('Clear board');

  // When pieces are placed and the tree created
  tapButton('Place white king');
  tapSquare('e1');
  tapButton('Place white rook');
  tapSquare('a1');
  tapButton('Place black king');
  tapSquare('e8');
  pressCreate();

  // Then it is sent with White to move, and the castling they allow
  expect(await savedBody()).toMatchObject({ start_fen: ROOK_ENDING });
});

it('keeps Black to move when the board is cleared', async () => {
  // Given a FEN with Black to move, shown on the board
  typeIn('Name', 'Rook endings');
  pickRadio('Use a FEN');
  typeIn('FEN', '4k3/8/8/8/8/8/R7/4K3 b - - 0 1');
  pickRadio('Set up a position');

  // When the board is cleared, pieces are placed and the tree created
  tapButton('Clear board');
  tapButton('Place white king');
  tapSquare('e1');
  tapButton('Place black king');
  tapSquare('e8');
  pressCreate();

  // Then Black still moves first
  expect(await savedBody()).toMatchObject({
    start_fen: '4k3/8/8/8/8/8/8/4K3 b - - 0 1',
  });
});

it('removes a piece by placing the same one on it', () => {
  // Given a white pawn picked to place
  pickRadio('Set up a position');
  tapButton('Place white pawn');

  // When a square with a white pawn is tapped
  tapSquare('e2, white pawn');

  // Then the pawn goes
  expect(shownSquare('e2')).toBeInTheDocument();
});

it('stops placing a piece once it is pressed again', () => {
  // Given a piece pressed twice
  pickRadio('Set up a position');
  tapButton('Place white queen');
  expect(
    screen.getByRole('button', { name: 'Place white queen' }),
  ).toBePressed();
  tapButton('Place white queen');

  // When a square is tapped
  tapSquare('e4');

  // Then nothing is placed
  expect(shownSquare('e4')).toBeInTheDocument();
});

it('removes each piece tapped while the bin is on', () => {
  // Given the bin turned on
  pickRadio('Set up a position');
  tapButton('Remove a piece');

  // When two pieces and an empty square are tapped
  tapSquare('e2, white pawn');
  tapSquare('d8, black queen');
  tapSquare('e4');

  // Then only the pieces go
  expect(shownSquare('e2')).toBeInTheDocument();
  expect(shownSquare('d8')).toBeInTheDocument();
  expect(shownSquare('e4')).toBeInTheDocument();
});

it('removes only the piece already tapped when the bin is pressed', () => {
  // Given a piece tapped on the board
  pickRadio('Set up a position');
  tapSquare('e2, white pawn');

  // When the bin is pressed and another piece tapped
  tapButton('Remove a piece');
  tapSquare('d2, white pawn');

  // Then only the first piece goes
  expect(shownSquare('e2')).toBeInTheDocument();
  expect(shownSquare('d2, white pawn')).toBeInTheDocument();
});

it('places a piece instead of moving the one already tapped', () => {
  // Given a piece tapped on the board, then one picked to place
  pickRadio('Set up a position');
  tapSquare('e2, white pawn');
  tapButton('Place black knight');

  // When a square is tapped, and the knight put down
  tapSquare('e4');
  tapButton('Place black knight');
  tapSquare('e5');

  // Then the knight is placed and the tapped piece stays
  expect(shownSquare('e4, black knight')).toBeInTheDocument();
  expect(shownSquare('e2, white pawn')).toBeInTheDocument();
  expect(shownSquare('e5')).toBeInTheDocument();
});

it('puts the standard position back on Reset, and saves it as standard', async () => {
  // Given a cleared board
  typeIn('Name', 'Dutch');
  pickRadio('Set up a position');
  tapButton('Clear board');
  expect(shownSquare('e1')).toBeInTheDocument();

  // When it is reset and the tree created
  tapButton('Reset');
  expect(shownSquare('e1, white king')).toBeInTheDocument();
  pressCreate();

  // Then no start position is sent
  expect(await savedBody()).not.toHaveProperty('start_fen');
});

it('lets go of a tapped piece on Clear board and Reset', () => {
  // Given a piece tapped, then the board cleared and reset
  pickRadio('Set up a position');
  tapSquare('e2, white pawn');
  tapButton('Clear board');
  tapButton('Reset');

  // When another square is tapped
  tapSquare('e4');

  // Then the piece stays where it was
  expect(shownSquare('e2, white pawn')).toBeInTheDocument();
});

it('refuses an impossible position until it is changed', () => {
  // Given a position without a black king
  typeIn('Name', 'Rook endings');
  pickRadio('Set up a position');
  tapSquare('d8, black queen');
  tapSquare('e8, black king');

  // When the tree is created
  const dialog = screen.getByRole('dialog', { hidden: true });
  // mock-reason: jsdom has no layout, so every height is 0.
  vi.spyOn(dialog, 'scrollHeight', 'get').mockReturnValue(900);
  pressCreate();

  // Then it isn't saved, and the form scrolls down to what's wrong
  expect(screen.getByRole('alert')).toHaveTextContent('Black needs one king.');
  expect(dialog.scrollTop).toBe(900);
  expect(window.fetch).not.toHaveBeenCalled();

  // When the position is changed
  tapSquare('e8, black queen');
  tapSquare('d8');

  // Then the error goes
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('carries a position between the board and the FEN', async () => {
  // Given a FEN with Black to move
  typeIn('Name', 'Rook endings');
  pickRadio('Use a FEN');
  typeIn('FEN', '4k3/8/8/8/8/8/R7/4K3 b - - 0 1');

  // When a rook is moved home on the board
  pickRadio('Set up a position');
  tapSquare('a2, white rook');
  tapSquare('a1');

  // Then the FEN has the rook, with Black still to move
  const withRook = ROOK_ENDING.replace(' w ', ' b ');
  pickRadio('Use a FEN');
  expect(screen.getByLabelText('FEN')).toHaveValue(withRook);
  pressCreate();
  expect(await savedBody()).toMatchObject({ start_fen: withRook });
});

it('carries the restored standard position into the FEN field', async () => {
  // Given a pawn moved from its starting square
  typeIn('Name', 'Dutch');
  pickRadio('Set up a position');
  tapSquare('e2, white pawn');
  tapSquare('e4');

  // When the pawn moves back and the FEN is shown
  tapSquare('e4, white pawn');
  tapSquare('e2');
  pickRadio('Use a FEN');

  // Then the full FEN is shown and the tree saves with the default start
  expect(screen.getByLabelText('FEN')).toHaveValue(START_FEN);
  pressCreate();
  expect(await savedBody()).not.toHaveProperty('start_fen');
});

it('keeps only the moved king when two share a colour', async () => {
  // Given a FEN with two white kings
  typeIn('Name', 'Rook endings');
  pickRadio('Use a FEN');
  typeIn('FEN', '4k3/8/8/8/8/8/8/R3K2K w - - 0 1');
  pickRadio('Set up a position');

  // When one king moves to an empty square
  tapSquare('h1, white king');
  tapSquare('h2');

  // Then the tree can start with just the white king on h2
  expect(shownSquare('e1')).toBeInTheDocument();
  pressCreate();
  expect(await savedBody()).toMatchObject({
    start_fen: '4k3/8/8/8/8/8/7K/R7 w - - 0 1',
  });
});

it('fixes a FEN with two kings of one colour on the board', async () => {
  // Given a FEN with two white kings and uneven spaces
  typeIn('Name', 'Rook endings');
  pickRadio('Use a FEN');
  typeIn('FEN', '4k3/8/8/8/8/8/8/R3K2K  w   - - 0 1');
  expect(shownSquare('h1, white king')).toBeInTheDocument();

  // When the extra king moves onto the other king
  pickRadio('Set up a position');
  tapSquare('h1, white king');
  tapSquare('e1, white king');
  pressCreate();

  // Then the original castling restriction stays in place
  expect(await savedBody()).toMatchObject({
    start_fen: ROOK_ENDING.replace(' Q ', ' - '),
  });
});
