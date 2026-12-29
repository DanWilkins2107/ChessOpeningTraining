import { act, cleanup, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
  ENDGAMES,
  OPENINGS,
} from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { supabase } from '../../../../../../supabase';
import { authSettled } from '../../../../../../tests-shared/authSettled';
import { failRequestsTo } from '../../../../../../tests-shared/failRequestsTo';
import {
  renderAt,
  renderSettledAt,
} from '../../../../../../tests-shared/renderAt';
import { createTestUser } from '../../../../../../tests-shared/testUser';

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
  return user;
}

async function savedTrees() {
  const { data, error } = await supabase
    .from('move_trees')
    .select('folder_id, name, side, start_fen, moves');
  if (error) throw error;
  return data;
}

async function savedPick() {
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  return data.user.user_metadata.picked_move_tree_id;
}

// Adding holds this lock, so getting it means every load so far has finished.
const addingFinished = () =>
  navigator.locks.request('add-picked-move-tree', async () => {});

async function loadAppUntilAddingFinished() {
  await renderSettledAt('/move-trees');
  await act(addingFinished);
}

it.each([opening, endgame])(
  'adds the picked move tree, $name, and shows it',
  async (tree) => {
    // Given a user who picked a ready-made move tree
    await signInWithPick(tree.id);

    // When the app loads
    await loadAppUntilAddingFinished();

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
    expect(await savedPick()).toBeUndefined();
  },
);

it('adds the move tree once when two tabs load together', async () => {
  // Given a user who picked a ready-made move tree
  await signInWithPick(opening.id);

  // When two tabs load
  renderAt('/move-trees');
  renderAt('/move-trees');
  await authSettled();
  await act(addingFinished);

  // Then they have one copy
  expect(await savedTrees()).toHaveLength(1);
});

it('leaves the move tree deleted once they delete it', async () => {
  // Given a user who deleted the move tree they were given
  await signInWithPick(opening.id);
  await loadAppUntilAddingFinished();
  expect(await savedPick()).toBeUndefined();
  cleanup();
  const { error } = await supabase
    .from('move_trees')
    .delete()
    .eq('name', opening.name);
  expect(error).toBeNull();

  // When the app loads again
  await loadAppUntilAddingFinished();

  // Then it stays deleted
  expect(await savedTrees()).toEqual([]);
});

it('adds nothing when another device already has', async () => {
  // Given a device whose stored session still has the pick another one cleared
  const { signedInClient } = await signInWithPick(opening.id);
  const otherDevice = await signedInClient();
  const { error } = await otherDevice.auth.updateUser({
    data: { picked_move_tree_id: null },
  });
  expect(error).toBeNull();

  // When the app loads
  await loadAppUntilAddingFinished();

  // Then no move tree is added
  expect(await savedTrees()).toEqual([]);
});

it.each(['GET', 'POST'] as const)(
  'tries again on the next load when a %s fails',
  async (method) => {
    // Given a load that couldn't add the picked move tree
    await signInWithPick(opening.id);
    failRequestsTo('/rest/v1/move_trees', method);
    await loadAppUntilAddingFinished();
    vi.restoreAllMocks();
    cleanup();
    expect(await savedPick()).toBe(opening.id);
    expect(await savedTrees()).toEqual([]);

    // When the app loads again
    await loadAppUntilAddingFinished();

    // Then the move tree is added
    expect(await savedPick()).toBeUndefined();
    expect(await savedTrees()).toHaveLength(1);
  },
);

it('adds no second copy when the pick could not be cleared', async () => {
  // Given a load that added the move tree but couldn't clear the pick
  await signInWithPick(opening.id);
  // mock-reason: the local server cannot be made to fail one request on demand,
  // and reading the user, which must work, has the same URL.
  const updateUser = vi
    .spyOn(supabase.auth, 'updateUser')
    .mockRejectedValue(new Error('Server down'));
  await loadAppUntilAddingFinished();
  expect(updateUser).toHaveBeenCalled();
  vi.restoreAllMocks();
  cleanup();
  expect(await savedPick()).toBe(opening.id);
  expect(await savedTrees()).toHaveLength(1);

  // When the app loads again
  await loadAppUntilAddingFinished();

  // Then the pick is cleared, and there is still one copy
  expect(await savedPick()).toBeUndefined();
  expect(await savedTrees()).toHaveLength(1);
});

it('ignores a pick that is not a ready-made move tree', async () => {
  // Given a user whose pick names no ready-made move tree
  await signInWithPick('nonsense');

  // When the app loads
  await loadAppUntilAddingFinished();

  // Then no move tree is added
  expect(await savedTrees()).toEqual([]);
});
