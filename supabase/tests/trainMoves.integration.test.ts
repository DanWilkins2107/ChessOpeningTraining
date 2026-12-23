import type { SupabaseClient } from '@supabase/supabase-js';
import postgres from 'postgres';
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

const event = (change: Partial<TrainingEvent> = {}): TrainingEvent => ({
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
  await saveTree(user.client, Side.White, E4_C6);
  return user;
}

async function saveTree(client: SupabaseClient, side: Side, moves: object[]) {
  const { error } = await client
    .from('move_trees')
    .insert({ name: 'Tree', side, moves });
  if (error) throw error;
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
  const { id } = await trainer();

  // When they train e4 right, then c6 wrong
  await trainMove(sql, id, event());
  await trainMove(
    sql,
    id,
    event({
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
  const { id } = await trainer();

  // When they train two of their moves and one of the opponent's
  await trainMove(sql, id, event());
  await trainMove(sql, id, event({ correct: false }));
  await trainMove(
    sql,
    id,
    event({ position: KEY_AFTER_E4, san: 'c6', path: ['e4', 'c6'] }),
  );

  // Then the day counts two moves
  expect(await movesTrained(id)).toEqual([{ day: utcDay(), moves_trained: 2 }]);
});

it('counts days separately', async () => {
  // Given a signed-in user
  const { id } = await trainer();

  // When they train a move yesterday and one today
  await trainMove(sql, id, event({ day: utcDay(-1) }));
  await trainMove(sql, id, event());

  // Then each day counts one move
  expect(await movesTrained(id)).toEqual(
    expect.arrayContaining([
      { day: utcDay(-1), moves_trained: 1 },
      { day: utcDay(), moves_trained: 1 },
    ]),
  );
});

it("records a move from any of the side's trees", async () => {
  // Given a user whose second white tree holds 1. d4
  const { id, client } = await trainer();
  await saveTree(client, Side.White, [{ san: 'd4', children: [] }]);

  // When they train 1. d4
  const result = await trainMove(sql, id, event({ san: 'd4', path: ['d4'] }));

  // Then it is recorded
  expect(result).toBe('recorded');
  expect(await storedEvents(id)).toHaveLength(1);
});

it.each([
  ['a move no tree holds', event({ san: 'd4', path: ['d4'] })],
  [
    'a line no tree holds',
    event({ position: KEY_AFTER_E4, san: 'c5', path: ['e4', 'c5'] }),
  ],
  ["a move only the other side's tree holds", event({ side: Side.Black })],
])('records nothing for %s', async (_, missing) => {
  // Given a user whose only white tree holds 1. e4 c6
  const { id } = await trainer();

  // When they train a move it does not hold
  const result = await trainMove(sql, id, missing);

  // Then the move is not found, and neither an event nor a move trained is stored
  expect(result).toBe('moveNotFound');
  expect(await storedEvents(id)).toEqual([]);
  expect(await movesTrained(id)).toEqual([]);
});

it("does not find a move in another user's tree", async () => {
  // Given another user's tree holds 1. e4, and this user has no trees
  await trainer();
  const { id } = await signedInUser();

  // When this user trains 1. e4
  const result = await trainMove(sql, id, event());

  // Then the move is not found
  expect(result).toBe('moveNotFound');
});

it("deletes a user's training events with their account", async () => {
  // Given a user who trained a move
  const { id } = await trainer();
  await trainMove(sql, id, event());

  // When their account is deleted
  await deleteUser(id);

  // Then their events are gone
  expect(await storedEvents(id)).toEqual([]);
});
