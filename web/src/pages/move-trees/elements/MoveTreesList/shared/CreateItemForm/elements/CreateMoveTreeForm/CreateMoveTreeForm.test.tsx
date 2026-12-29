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

const pressCreate = () =>
  fireEvent.click(screen.getByRole('button', { name: 'Create tree' }));

const shownSquare = (name: string) => screen.queryByRole('gridcell', { name });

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
