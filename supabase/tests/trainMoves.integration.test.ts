import type { SupabaseClient } from '@supabase/supabase-js';
import postgres from 'postgres';
import { randomUUID } from 'node:crypto';
import { env } from 'node:process';
import { afterAll, expect, it } from 'vitest';
import { Side } from '../functions/train-moves/Side';
import { trainMove } from '../functions/train-moves/trainMove';
import type { TrainingEvent } from '../functions/train-moves/trainingEvent';
import { admin, deleteUser, signedInUser } from './tests-shared/testUsers';
import { KEY_AFTER_E4, KEY_AT_START } from './tests-shared/positionKeys';
import { utcDay } from './tests-shared/utcDay';

const sql = postgres(env.SUPABASE_DB_URL!);
afterAll(() => sql.end());

const e4Event = (
  moveTreeId: string,
  change: Partial<TrainingEvent> = {},
): TrainingEvent => ({
  moveTreeId,
  position: KEY_AT_START,
  san: 'e4',
  path: ['e4'],
  correct: true,
  side: Side.White,
  day: utcDay(),
  ...change,
});

const E4_C6 = [{ san: 'e4', children: [{ san: 'c6', children: [] }] }];

// A user with a white tree holding 1. e4 c6, so the events below are found.
async function trainer() {
  const user = await signedInUser();
  const moveTreeId = await saveTree(user.client, Side.White, E4_C6);
  return { ...user, moveTreeId };
}

async function saveTree(
  client: SupabaseClient,
  side: Side,
  moves: object[],
): Promise<string> {
  const { data, error } = await client
    .from('move_trees')
    .insert({ name: 'Tree', side, moves })
    .select('id')
    .single();
  if (error) throw error;
  return data.id;
}

const storedEvents = async (ownerId: string) =>
  (
    await admin
      .from('training_events')
      .select('side, position, san, correct, day')
      .eq('owner_id', ownerId)
      .order('id')
  ).data;

const movesTrained = async (ownerId: string) =>
  (
    await admin
      .from('training_days')
      .select('day, moves_trained')
      .eq('owner_id', ownerId)
  ).data;

it('stores each move trained as an event, in order', async () => {
  // Given a signed-in user
  const { id, moveTreeId } = await trainer();

  // When they train e4 right, then c6 wrong
  await trainMove(sql, id, e4Event(moveTreeId));
  await trainMove(
    sql,
    id,
    e4Event(moveTreeId, {
      position: KEY_AFTER_E4,
      san: 'c6',
      path: ['e4', 'c6'],
      correct: false,
    }),
  );

  // Then both events are stored, in that order
  expect(await storedEvents(id)).toEqual([
    {
      side: Side.White,
      position: KEY_AT_START,
      san: 'e4',
      correct: true,
      day: utcDay(),
    },
    {
      side: Side.White,
      position: KEY_AFTER_E4,
      san: 'c6',
      correct: false,
      day: utcDay(),
    },
  ]);
});

it("counts the user's own moves on the day, right or wrong, and not the opponent's", async () => {
  // Given a white user
  const { id, moveTreeId } = await trainer();

  // When they train two of their moves and one of the opponent's
  await trainMove(sql, id, e4Event(moveTreeId));
  await trainMove(sql, id, e4Event(moveTreeId, { correct: false }));
  await trainMove(
    sql,
    id,
    e4Event(moveTreeId, {
      position: KEY_AFTER_E4,
      san: 'c6',
      path: ['e4', 'c6'],
    }),
  );

  // Then the day counts two moves
  expect(await movesTrained(id)).toEqual([{ day: utcDay(), moves_trained: 2 }]);
});

it('counts days separately', async () => {
  // Given a signed-in user
  const { id, moveTreeId } = await trainer();

  // When they train a move yesterday and one today
  await trainMove(sql, id, e4Event(moveTreeId, { day: utcDay(-1) }));
  await trainMove(sql, id, e4Event(moveTreeId));

  // Then each day counts one move
  expect(await movesTrained(id)).toEqual(
    expect.arrayContaining([
      { day: utcDay(-1), moves_trained: 1 },
      { day: utcDay(), moves_trained: 1 },
    ]),
  );
});

it.each([
  ['a move the tree does not hold', { san: 'd4', path: ['d4'] }],
  [
    'a line the tree does not hold',
    { position: KEY_AFTER_E4, san: 'c5', path: ['e4', 'c5'] },
  ],
  ['a tree that is now for the other side', { side: Side.Black }],
  ['a deleted tree', { moveTreeId: randomUUID() }],
])('records nothing for %s', async (_, missing) => {
  // Given a user with a white tree holding 1. e4 c6
  const { id, moveTreeId } = await trainer();

  // When they train a move it does not hold
  const result = await trainMove(sql, id, e4Event(moveTreeId, missing));

  // Then the move is not found, and neither an event nor a move trained is stored
  expect(result).toBe('moveNotFound');
  expect(await storedEvents(id)).toEqual([]);
  expect(await movesTrained(id)).toEqual([]);
});

it("only looks in the given tree, not the side's others", async () => {
  // Given a user whose second white tree holds 1. d4
  const { id, client, moveTreeId } = await trainer();
  const d4TreeId = await saveTree(client, Side.White, [
    { san: 'd4', children: [] },
  ]);
  const d4 = { san: 'd4', path: ['d4'] };

  // When they train 1. d4 against each tree
  const inFirst = await trainMove(sql, id, e4Event(moveTreeId, d4));
  const inSecond = await trainMove(sql, id, e4Event(d4TreeId, d4));

  // Then only the second holds it
  expect(inFirst).toBe('moveNotFound');
  expect(inSecond).toBe('recorded');
});

it("does not find a move in another user's tree", async () => {
  // Given another user's tree holds 1. e4
  const { moveTreeId } = await trainer();
  const { id } = await signedInUser();

  // When this user trains 1. e4 against it
  const result = await trainMove(sql, id, e4Event(moveTreeId));

  // Then the move is not found
  expect(result).toBe('moveNotFound');
});

it("deletes a user's training events with their account", async () => {
  // Given a user who trained a move
  const { id, moveTreeId } = await trainer();
  await trainMove(sql, id, e4Event(moveTreeId));

  // When their account is deleted
  await deleteUser(id);

  // Then their events are gone
  expect(await storedEvents(id)).toEqual([]);
});
