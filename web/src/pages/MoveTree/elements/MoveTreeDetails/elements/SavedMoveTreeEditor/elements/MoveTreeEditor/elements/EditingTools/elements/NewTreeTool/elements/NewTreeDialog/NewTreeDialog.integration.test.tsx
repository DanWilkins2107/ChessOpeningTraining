import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { supabase } from '../../../../../../../../../../../../../../supabase';
import { move } from '../../../../../../../../../../../../../../tests-shared/moveNode';
import { newestMoveTree } from '../../../../../../../../../../../../../../tests-shared/newestMoveTree';
import { createTestUser } from '../../../../../../../../../../../../../../tests-shared/testUser';
import { withQueryClient } from '../../../../../../../../../../../../../../tests-shared/withQueryClient';
import { NewTreeDialog } from './NewTreeDialog';

const KNIGHT_ODDS_FEN =
  'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/R1BQKBNR w KQkq - 0 1';

const COMMENTED_E4 = {
  ...move('e4', move('e5', move('Nf3'))),
  comment: 'Best by test',
};

const renderOnRouter = (folderId: string | null = null) => {
  const onClose = vi.fn();
  const router = createMemoryRouter([
    {
      path: '*',
      element: (
        <NewTreeDialog
          source={{
            name: 'Italian Game',
            side: 'white',
            startFen: KNIGHT_ODDS_FEN,
            folderId: folderId,
            moves: [COMMENTED_E4],
            line: ['e4', 'e5'],
          }}
          onRemoveFromLastMoveOf={async () => 'saved'}
          onClose={onClose}
        />
      ),
    },
  ]);
  render(withQueryClient(<RouterProvider router={router} />));
  return { router, onClose };
};

const createTree = () =>
  fireEvent.click(screen.getByRole('button', { name: 'Create tree' }));

const onlyMoveTree = async () =>
  (await supabase.from('move_trees').select('id, moves, start_fen').single())
    .data;

it('creates a tree of the line in the same folder, then offers to stay', async () => {
  // Given a signed-in user, starting a new tree from one in their folder
  const author = await createTestUser();
  const client = await author.signedInClient();
  const { data: folder, error } = await client
    .from('folders')
    .insert({ name: 'Openings' })
    .select('id')
    .single();
  if (error) throw error;
  await author.signIn();
  const { router, onClose } = renderOnRouter(folder.id);

  // When they pick Black and create it
  fireEvent.click(screen.getByRole('radio', { name: 'Black' }));
  createTree();

  // Then they are told, and it is stored in that folder, holding the line,
  // its comment and its start position
  expect(
    await screen.findByRole('dialog', {
      name: 'Italian Game: 1... e5 has been created',
    }),
  ).toBeInTheDocument();
  expect(await newestMoveTree()).toEqual({
    folder_id: folder.id,
    name: 'Italian Game: 1... e5',
    side: 'black',
  });
  expect(await onlyMoveTree()).toMatchObject({
    moves: [{ ...move('e4', move('e5')), comment: 'Best by test' }],
    start_fen: KNIGHT_ODDS_FEN,
  });

  // And staying closes the dialog without leaving the page
  fireEvent.click(screen.getByRole('button', { name: 'Stay here' }));
  expect(onClose).toHaveBeenCalledOnce();
  expect(router.state.location.pathname).toBe('/');
});

it('stores the current position as the start without the earlier moves', async () => {
  // Given a signed-in user, starting a new tree after 1. e4 e5 at knight odds
  const author = await createTestUser();
  await author.signIn();
  renderOnRouter();

  // When they leave out the earlier moves, move the later ones and create it
  fireEvent.click(
    screen.getByRole('switch', { name: 'Include earlier moves' }),
  );
  fireEvent.click(
    screen.getByRole('switch', {
      name: 'Remove later moves from existing move tree',
    }),
  );
  createTree();

  // Then it starts from that position, holding only the later moves
  await screen.findByRole('button', { name: 'Go to new tree' });
  expect(await onlyMoveTree()).toMatchObject({
    moves: [move('Nf3')],
    start_fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/R1BQKBNR w KQkq e6 0 2',
  });
});

it('goes to the new tree', async () => {
  // Given a tree just created
  const author = await createTestUser();
  await author.signIn();
  const { router } = renderOnRouter();
  createTree();
  const goToTree = await screen.findByRole('button', {
    name: 'Go to new tree',
  });
  const created = await onlyMoveTree();

  // When going to it
  fireEvent.click(goToTree);

  // Then its page opens, at its last move
  await vi.waitFor(() =>
    expect(router.state.location.pathname).toBe(`/tree/${created?.id}`),
  );
  expect(router.state.location.state).toEqual({ openAtLastMove: true });
});

it('says when the tree could not be created, keeping the form', async () => {
  // Given nobody signed in
  renderOnRouter();

  // When creating the tree
  createTree();

  // Then the error shows, and it can be tried again
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't create your move tree, try again",
  );
  expect(screen.getByRole('button', { name: 'Create tree' })).toBeEnabled();
});
