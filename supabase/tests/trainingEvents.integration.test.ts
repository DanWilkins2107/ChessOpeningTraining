import type { SupabaseClient } from '@supabase/supabase-js';
import { expect, it } from 'vitest';
import { admin, anonClient, signedInUser } from './tests-shared/testUsers';
import {
  CHECK_VIOLATION,
  PERMISSION_DENIED,
} from './tests-shared/pgErrorCodes';
import { utcDay } from './tests-shared/utcDay';

const AFTER_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -';

const eventRow = (ownerId: string, change: object = {}) => ({
  owner_id: ownerId,
  side: 'black',
  position: AFTER_E4,
  san: 'c6',
  correct: true,
  day: utcDay(),
  ...change,
});

async function userWhoTrained() {
  const user = await signedInUser();
  const { error } = await admin
    .from('training_events')
    .insert(eventRow(user.id));
  if (error) throw error;
  return user;
}

const storedSans = async (ownerId: string) =>
  (
    await admin.from('training_events').select('san').eq('owner_id', ownerId)
  ).data?.map((row) => row.san);

it.each([
  ['a full FEN', { position: `${AFTER_E4} 0 1` }],
  ['empty castling', { position: '8/8/8/8/8/8/8/8 w  -' }],
  ['a move that is not SAN', { san: 'Pe5' }],
  ['a side that is not white or black', { side: 'both' }],
])('refuses an event with %s', async (_, invalid) => {
  // Given a signed-in user
  const { id } = await signedInUser();

  // When the server stores an invalid event for them
  const { error } = await admin
    .from('training_events')
    .insert(eventRow(id, invalid));

  // Then it is refused, and nothing is stored
  expect(error?.code).toBe(CHECK_VIOLATION);
  expect(await storedSans(id)).toEqual([]);
});

it('lets the owner read their training events', async () => {
  // Given a user who trained c6
  const { id, client } = await userWhoTrained();

  // When they read training events
  const { data } = await client.from('training_events').select('owner_id, san');

  // Then they see theirs
  expect(data).toEqual([{ owner_id: id, san: 'c6' }]);
});

it('hides training events from other users', async () => {
  // Given a user who trained, and a different signed-in user
  await userWhoTrained();
  const { client } = await signedInUser();

  // When the other user reads training events
  const { data } = await client.from('training_events').select();

  // Then they see nothing
  expect(data).toEqual([]);
});

it.each([
  [
    'create',
    (client: SupabaseClient, id: string) =>
      client.from('training_events').insert(eventRow(id, { san: 'e5' })),
  ],
  [
    'change',
    (client: SupabaseClient, id: string) =>
      client.from('training_events').update({ san: 'e5' }).eq('owner_id', id),
  ],
  [
    'delete',
    (client: SupabaseClient, id: string) =>
      client.from('training_events').delete().eq('owner_id', id),
  ],
])('refuses the owner a direct %s', async (_, request) => {
  // Given a user who trained c6
  const { id, client } = await userWhoTrained();

  // When they write the table directly
  const { error } = await request(client, id);

  // Then it is refused, and their events are untouched
  expect(error?.code).toBe(PERMISSION_DENIED);
  expect(await storedSans(id)).toEqual(['c6']);
});

it('refuses a read by a signed-out visitor', async () => {
  // Given a signed-out visitor

  // When they read training events
  const { error } = await anonClient().from('training_events').select();

  // Then it is refused
  expect(error?.code).toBe(PERMISSION_DENIED);
});
