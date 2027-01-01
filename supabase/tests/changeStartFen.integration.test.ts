import type { SupabaseClient } from '@supabase/supabase-js';
import { expect, it } from 'vitest';
import type { MoveNode } from '../../web/src/shared/MoveNode/MoveNode';
import { move } from '../../web/src/tests-shared/moveNode';
import {
  CHECK_VIOLATION,
  CONFLICT,
  NOT_FOUND,
  PERMISSION_DENIED,
} from './tests-shared/pgErrorCodes';
import { KEY_AFTER_E4 } from './tests-shared/positionKeys';
import { admin, anonClient, signedInUser } from './tests-shared/testUsers';

const FEN_AFTER_E4 = `${KEY_AFTER_E4} 0 1`;
const KNIGHT_FEN = '4k3/8/8/8/8/8/8/4K1N1 w - - 0 1';

const MOVES = [move('e4', move('c6')), move('Nf3')];
const REMAINING_MOVES = [move('Nf3')];
const OTHER_MOVES = [move('d4')];

const ORIGINAL_MOVE_TREE = { start_fen: null, moves: MOVES, moves_version: 0 };

async function ownerWithMoveTree() {
  const { client } = await signedInUser();
  const { data, error } = await client
    .from('move_trees')
    .insert({ name: 'Main line', side: 'black', moves: MOVES })
    .select('id')
    .single();
  if (error) throw error;
  return { client, id: data.id };
}

const changeStartFen = (
  client: SupabaseClient,
  id: string,
  startFen: string | null,
  moves: MoveNode[],
  version: number,
) =>
  client.rpc('change_start_fen', {
    id,
    start_fen: startFen,
    moves,
    moves_version: version,
  });

const saveMoves = (
  client: SupabaseClient,
  id: string,
  moves: MoveNode[],
  version: number,
) => client.rpc('save_moves', { id, moves, moves_version: version });

const storedStartFenAndMoves = async (id: string) =>
  (
    await admin
      .from('move_trees')
      .select('start_fen, moves, moves_version')
      .eq('id', id)
      .single()
  ).data;

it('saves the start FEN and remaining moves together', async () => {
  // Given a move tree from the normal start position
  const { client, id } = await ownerWithMoveTree();

  // When its owner changes the start FEN and removes a move
  const { data, error } = await changeStartFen(
    client,
    id,
    KNIGHT_FEN,
    REMAINING_MOVES,
    0,
  );

  // Then both are stored, as one new version
  expect(error).toBeNull();
  expect(data).toBe(1);
  expect(await storedStartFenAndMoves(id)).toEqual({
    start_fen: KNIGHT_FEN,
    moves: REMAINING_MOVES,
    moves_version: 1,
  });
});

it('changes back to the normal start position', async () => {
  // Given a move tree with a start FEN
  const { client, id } = await ownerWithMoveTree();
  await changeStartFen(client, id, KNIGHT_FEN, MOVES, 0);

  // When its owner clears the start FEN
  const { error } = await changeStartFen(client, id, null, MOVES, 1);

  // Then it has none
  expect(error).toBeNull();
  expect(await storedStartFenAndMoves(id)).toEqual({
    ...ORIGINAL_MOVE_TREE,
    moves_version: 2,
  });
});

it('refuses a change when the moves were saved elsewhere', async () => {
  // Given a move tree whose moves were saved since version 0
  const { client, id } = await ownerWithMoveTree();
  await saveMoves(client, id, OTHER_MOVES, 0);

  // When its owner changes the start FEN from version 0
  const { error, status } = await changeStartFen(
    client,
    id,
    KNIGHT_FEN,
    REMAINING_MOVES,
    0,
  );

  // Then it is refused as a conflict, and nothing is overwritten
  expect(error?.code).toBe(CONFLICT);
  expect(status).toBe(409);
  expect(await storedStartFenAndMoves(id)).toEqual({
    start_fen: null,
    moves: OTHER_MOVES,
    moves_version: 1,
  });
});

it.each([
  [
    'another start FEN',
    (client: SupabaseClient, id: string) =>
      changeStartFen(client, id, FEN_AFTER_E4, MOVES, 0),
  ],
  [
    'new moves',
    (client: SupabaseClient, id: string) =>
      saveMoves(client, id, OTHER_MOVES, 0),
  ],
])(
  'refuses %s from before the start FEN changed, even if every move was kept',
  async (_, outOfDateSave) => {
    // Given a start FEN changed since version 0, with every move kept
    const { client, id } = await ownerWithMoveTree();
    await changeStartFen(client, id, KNIGHT_FEN, MOVES, 0);

    // When its owner saves from version 0
    const { error } = await outOfDateSave(client, id);

    // Then it is refused, and nothing is overwritten
    expect(error?.code).toBe(CONFLICT);
    expect(await storedStartFenAndMoves(id)).toEqual({
      start_fen: KNIGHT_FEN,
      moves: MOVES,
      moves_version: 1,
    });
  },
);

it.each([
  ['a start FEN', KNIGHT_FEN],
  ['the normal start position', null],
])('accepts a repeat of a change to %s', async (_, startFen) => {
  // Given a change whose response was lost
  const { client, id } = await ownerWithMoveTree();
  await changeStartFen(client, id, startFen, REMAINING_MOVES, 0);

  // When its owner sends the same change again
  const { data, error } = await changeStartFen(
    client,
    id,
    startFen,
    REMAINING_MOVES,
    0,
  );

  // Then it returns the stored version, which has not gone up
  expect(error).toBeNull();
  expect(data).toBe(1);
  expect((await storedStartFenAndMoves(id))?.moves_version).toBe(1);
});

it('accepts only one of a start FEN change and a concurrent save', async () => {
  // Given a move tree
  const { client, id } = await ownerWithMoveTree();

  // When its start FEN and its moves are changed from the same version at once
  const results = await Promise.all([
    changeStartFen(client, id, KNIGHT_FEN, REMAINING_MOVES, 0),
    saveMoves(client, id, OTHER_MOVES, 0),
  ]);

  // Then one is saved, and the other is refused
  const codes = results.map(({ error }) => error?.code);
  expect(codes).toContain(undefined);
  expect(codes).toContain(CONFLICT);
  expect((await storedStartFenAndMoves(id))?.moves_version).toBe(1);
});

it.each([
  ['start FEN', 'not a FEN', REMAINING_MOVES],
  ['moves', KNIGHT_FEN, [{ ...move('e4'), comment: '' }]],
])('saves neither when the %s is invalid', async (_, startFen, moves) => {
  // Given a move tree
  const { client, id } = await ownerWithMoveTree();

  // When its owner sends a change with one invalid part
  const { error } = await changeStartFen(client, id, startFen, moves, 0);

  // Then it is refused, and nothing is saved
  expect(error?.code).toBe(CHECK_VIOLATION);
  expect(await storedStartFenAndMoves(id)).toEqual(ORIGINAL_MOVE_TREE);
});

it.each([
  ['another user', async () => (await signedInUser()).client, NOT_FOUND],
  ['a signed-out visitor', async () => anonClient(), PERMISSION_DENIED],
])('refuses a change by %s', async (_, otherClient, code) => {
  // Given a move tree
  const { id } = await ownerWithMoveTree();

  // When someone else changes its start FEN
  const { error } = await changeStartFen(
    await otherClient(),
    id,
    KNIGHT_FEN,
    REMAINING_MOVES,
    0,
  );

  // Then it is refused, and nothing is saved
  expect(error?.code).toBe(code);
  expect(await storedStartFenAndMoves(id)).toEqual(ORIGINAL_MOVE_TREE);
});
