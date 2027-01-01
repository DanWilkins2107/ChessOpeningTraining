import type { SupabaseClient } from '@supabase/supabase-js';
import { expect, it } from 'vitest';
import {
  admin,
  anonClient,
  deleteUser,
  signedInUser,
} from './tests-shared/testUsers';
import {
  CHECK_VIOLATION,
  GENERATED_ALWAYS,
  NOT_NULL_VIOLATION,
  PERMISSION_DENIED,
  TOO_MANY_REQUESTS,
} from './tests-shared/pgErrorCodes';
import { randomTimestamp } from './tests-shared/randomTimestamp';

const FEEDBACK = { category: 'new_feature', text: 'Dark mode' };
const HOUR_MS = 60 * 60 * 1000;

const sendFeedback = (client: SupabaseClient, feedback: object = FEEDBACK) =>
  client.from('feedback').insert(feedback);

const storedFeedback = async (ownerId: string) =>
  (await admin.from('feedback').select().eq('owner_id', ownerId)).data;

async function userWhoSentFeedback(count: number, hoursAgo = 0) {
  const user = await signedInUser();
  const { error } = await admin.from('feedback').insert(
    Array.from({ length: count }, () => ({
      ...FEEDBACK,
      owner_id: user.id,
      created_at: new Date(Date.now() - hoursAgo * HOUR_MS).toISOString(),
    })),
  );
  if (error) throw error;
  return user;
}

it.each(['existing_feature', 'new_feature', 'bug_fix'])(
  'stores %s feedback as the signed-in user’s',
  async (category) => {
    // Given a signed-in user
    const { id, client } = await signedInUser();

    // When they send feedback in this category
    const { error } = await sendFeedback(client, { ...FEEDBACK, category });

    // Then it is stored as theirs, with the id and timestamp filled in
    expect(error).toBeNull();
    expect(await storedFeedback(id)).toEqual([
      {
        id: expect.any(Number),
        owner_id: id,
        category,
        text: 'Dark mode',
        created_at: expect.any(String),
      },
    ]);
  },
);

it('accepts 1,000 characters', async () => {
  // Given a signed-in user
  const { client } = await signedInUser();

  // When they send feedback of the maximum length
  const { error } = await sendFeedback(client, {
    ...FEEDBACK,
    text: 'a'.repeat(1000),
  });

  // Then it is accepted
  expect(error).toBeNull();
});

it.each([
  ['an unknown category', { category: 'praise' }, CHECK_VIOLATION],
  ['no category', { category: null }, NOT_NULL_VIOLATION],
  ['no text', { text: null }, NOT_NULL_VIOLATION],
  ['empty text', { text: '' }, CHECK_VIOLATION],
  ['untrimmed text', { text: ' Dark mode ' }, CHECK_VIOLATION],
  ['1,001 characters', { text: 'a'.repeat(1001) }, CHECK_VIOLATION],
])('refuses %s', async (_, change, code) => {
  // Given a signed-in user
  const { id, client } = await signedInUser();

  // When they send feedback with this problem
  const { error } = await sendFeedback(client, { ...FEEDBACK, ...change });

  // Then it is refused, and nothing is stored
  expect(error?.code).toBe(code);
  expect(await storedFeedback(id)).toEqual([]);
});

it('refuses feedback sent as another user', async () => {
  // Given two users
  const other = await signedInUser();
  const { client } = await signedInUser();

  // When one sends feedback as the other
  const { error } = await sendFeedback(client, {
    ...FEEDBACK,
    owner_id: other.id,
  });

  // Then it is refused, and nothing is stored
  expect(error?.code).toBe(PERMISSION_DENIED);
  expect(await storedFeedback(other.id)).toEqual([]);
});

it.each([
  ['id', 1, GENERATED_ALWAYS],
  ['created_at', randomTimestamp(), PERMISSION_DENIED],
])('refuses a client-set %s', async (column, value, code) => {
  // Given a signed-in user
  const { client } = await signedInUser();

  // When they send feedback with a value the server fills in
  const { error } = await sendFeedback(client, {
    ...FEEDBACK,
    [column]: value,
  });

  // Then it is refused
  expect(error?.code).toBe(code);
});

it.each([
  ['read', (client: SupabaseClient) => client.from('feedback').select()],
  [
    'change',
    (client: SupabaseClient, id: string) =>
      client.from('feedback').update({ text: 'Edited' }).eq('owner_id', id),
  ],
  [
    'delete',
    (client: SupabaseClient, id: string) =>
      client.from('feedback').delete().eq('owner_id', id),
  ],
])('refuses a %s by the sender', async (_, request) => {
  // Given a user who sent feedback
  const { id, client } = await userWhoSentFeedback(1);

  // When they try this on it
  const { error } = await request(client, id);

  // Then it is refused, and the feedback is untouched
  expect(error?.code).toBe(PERMISSION_DENIED);
  expect(await storedFeedback(id)).toEqual([expect.objectContaining(FEEDBACK)]);
});

it.each([
  ['send', (client: SupabaseClient) => sendFeedback(client)],
  ['read', (client: SupabaseClient) => client.from('feedback').select()],
])('refuses a %s by a signed-out visitor', async (_, request) => {
  // Given a signed-out visitor

  // When they try this
  const { error } = await request(anonClient());

  // Then it is refused
  expect(error?.code).toBe(PERMISSION_DENIED);
});

it('refuses an 11th submission within 24 hours', async () => {
  // Given a user who sent feedback 10 times, 23 hours ago
  const { id, client } = await userWhoSentFeedback(10, 23);

  // When they send more
  const { error, status } = await sendFeedback(client);

  // Then it is refused as too many requests
  expect(error?.code).toBe(TOO_MANY_REQUESTS);
  expect(status).toBe(429);
  expect(await storedFeedback(id)).toHaveLength(10);
});

it('accepts feedback again after 24 hours', async () => {
  // Given a user who sent feedback 10 times, 25 hours ago
  const { client } = await userWhoSentFeedback(10, 25);

  // When they send more
  const { error } = await sendFeedback(client);

  // Then it is accepted
  expect(error).toBeNull();
});

it('limits each user separately', async () => {
  // Given a user at the limit, and a different signed-in user
  await userWhoSentFeedback(10);
  const { client } = await signedInUser();

  // When the other user sends feedback
  const { error } = await sendFeedback(client);

  // Then it is accepted
  expect(error).toBeNull();
});

it('holds the limit against concurrent submissions', async () => {
  // Given a user who sent feedback 5 times
  const { id, client } = await userWhoSentFeedback(5);

  // When they send 10 more at once
  const results = await Promise.all(
    Array.from({ length: 10 }, () => sendFeedback(client)),
  );

  // Then only enough to reach 10 are stored
  expect(results.filter(({ error }) => error === null)).toHaveLength(5);
  expect(await storedFeedback(id)).toHaveLength(10);
});

it("deletes a user's feedback with their account", async () => {
  // Given a user who sent feedback
  const { id } = await userWhoSentFeedback(1);

  // When their account is deleted
  await deleteUser(id);

  // Then their feedback is gone
  expect(await storedFeedback(id)).toEqual([]);
});
