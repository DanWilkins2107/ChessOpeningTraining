import { cleanup, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
  ENDGAMES,
  OPENINGS,
} from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { supabase } from '../../../../../../supabase';
import { failRequestsTo } from '../../../../../../tests-shared/failRequestsTo';
import { neverSettles } from '../../../../../../tests-shared/neverSettles';
import { renderSettledAt } from '../../../../../../tests-shared/renderAt';
import { createTestUser } from '../../../../../../tests-shared/testUser';

const ADD_PATH = '/rest/v1/rpc/add_picked_move_tree';
const LIST_PATH = '/rest/v1/rpc/get_repertoire';

const opening = OPENINGS[0]!;
const endgame = ENDGAMES[0]!;

afterEach(() => {
  vi.restoreAllMocks();
});

async function signInWithPick(pickedId: string) {
  const user = await createTestUser();
  await user.signIn();
  const { error } = await supabase.auth.updateUser({
    data: { picked_move_tree_id: pickedId },
  });
  if (error) throw error;
}

async function savedTrees() {
  const { data, error } = await supabase
    .from('move_trees')
    .select('folder_id, name, side, start_fen, moves');
  if (error) throw error;
  return data;
}

function stallFirstListAndAddAfterItStarts() {
  const realFetch = window.fetch;
  let markFirstListRequested = () => {};
  const firstListRequested = new Promise<void>((resolve) => {
    markFirstListRequested = resolve;
  });
  let firstListStalled = false;
  // mock-reason: the local server cannot be made to answer in a set order.
  vi.spyOn(window, 'fetch').mockImplementation(async (input, init) => {
    if (String(input).includes(LIST_PATH) && !firstListStalled) {
      firstListStalled = true;
      markFirstListRequested();
      return neverSettles();
    }
    if (String(input).includes(ADD_PATH)) await firstListRequested;
    return realFetch(input, init);
  });
}

const requestsToAddMoveTree = () =>
  vi
    .mocked(window.fetch)
    .mock.calls.filter(([input]) => String(input).includes(ADD_PATH));

it.each([opening, endgame])(
  'adds the picked move tree, $name, and shows it',
  async (tree) => {
    // Given a user who picked a ready-made move tree
    await signInWithPick(tree.id);

    // When the app loads
    await renderSettledAt('/move-trees');

    // Then a copy is at the top level of their move trees, and on the page
    expect(await screen.findByText(tree.name)).toBeInTheDocument();
    expect(await savedTrees()).toEqual([
      {
        folder_id: null,
        name: tree.name,
        side: tree.side,
        start_fen: tree.startFen ?? null,
        moves: tree.moves,
      },
    ]);
  },
);

it('shows the move tree when the list started loading before it was added', async () => {
  // Given a list that is still loading when the move tree is added
  await signInWithPick(opening.id);
  stallFirstListAndAddAfterItStarts();

  // When the app loads
  await renderSettledAt('/move-trees');

  // Then the list loads again, with the move tree
  expect(await screen.findByText(opening.name)).toBeInTheDocument();
});

it('tries again on the next load when adding fails', async () => {
  // Given a load that couldn't add the picked move tree
  await signInWithPick(opening.id);
  failRequestsTo(ADD_PATH);
  await renderSettledAt('/move-trees');
  await vi.waitFor(() => expect(requestsToAddMoveTree()).toHaveLength(1));
  cleanup();
  vi.restoreAllMocks();
  expect(await savedTrees()).toEqual([]);

  // When the app loads again
  await renderSettledAt('/move-trees');

  // Then the move tree is added
  expect(await screen.findByText(opening.name)).toBeInTheDocument();
});

it('ignores a pick that is not a ready-made move tree', async () => {
  // Given a user whose pick names no ready-made move tree
  await signInWithPick('nonsense');
  // mock-reason: only watches for the request. Every request is real.
  vi.spyOn(window, 'fetch');

  // When the app loads
  await renderSettledAt('/move-trees');

  // Then it doesn't ask the server to add one
  expect(requestsToAddMoveTree()).toEqual([]);
});
