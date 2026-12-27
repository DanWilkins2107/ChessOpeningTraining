import { expect, it } from 'vitest';
import { admin, anonClient, signedInUser } from './tests-shared/testUsers';
import { PERMISSION_DENIED } from './tests-shared/pgErrorCodes';
import { KEY_AFTER_E4, KEY_AT_START } from './tests-shared/positionKeys';
import { utcDay } from './tests-shared/utcDay';

type User = Awaited<ReturnType<typeof signedInUser>>;

const NO_TRAINING = {
  moves_trained_by_day: [0, 0, 0, 0, 0, 0, 0],
  daily_test_scores: [null, null, null, null, null, null, null],
  accuracy: null,
  streak_days: 0,
};

async function insertOwned(table: string, rows: object[]) {
  const { error } = await admin.from(table).insert(rows);
  if (error) throw error;
}

const trainOn = ({ id }: User, movesByDay: [offset: number, moves: number][]) =>
  insertOwned(
    'training_days',
    movesByDay.map(([offset, moves_trained]) => ({
      owner_id: id,
      day: utcDay(offset),
      moves_trained,
    })),
  );

const answerMove = (
  { id }: User,
  correct: boolean,
  { offset = 0, position = KEY_AT_START, san = 'e4' } = {},
) =>
  insertOwned('training_events', [
    {
      owner_id: id,
      side: 'white',
      position,
      san,
      correct,
      day: utcDay(offset),
    },
  ]);

const insertDailyTest = ({ id }: User, offset: number, score: number | null) =>
  insertOwned('daily_tests', [
    {
      owner_id: id,
      day: utcDay(offset),
      lines: Array.from({ length: 10 }, (_, line) => ({ line })),
      line_index: 10,
      score,
    },
  ]);

async function historyOf({ client }: User) {
  const { data, error } = await client.rpc('get_training_history', {
    today: utcDay(),
  });
  if (error) throw error;
  return data;
}

it('is empty for a user who never trained', async () => {
  // Given a new user
  const user = await signedInUser();

  // When they get their history
  const history = await historyOf(user);

  // Then every day is empty, with no accuracy or streak
  expect(history).toEqual(NO_TRAINING);
});

it('lists the last 7 days of moves, oldest first', async () => {
  // Given moves on the oldest and newest days, and just outside them
  const user = await signedInUser();
  await trainOn(user, [
    [-7, 1],
    [-6, 2],
    [0, 3],
    [1, 4],
  ]);

  // When they get their history
  const history = await historyOf(user);

  // Then only the 7 days count, with 0 on days without training
  expect(history.moves_trained_by_day).toEqual([2, 0, 0, 0, 0, 0, 3]);
});

it('lists the last 7 days of scores, oldest first', async () => {
  // Given finished tests before and on the oldest day and yesterday, and today's unfinished
  const user = await signedInUser();
  await insertDailyTest(user, -7, 10);
  await insertDailyTest(user, -6, 70);
  await insertDailyTest(user, -1, 0);
  await insertDailyTest(user, 0, null);

  // When they get their history
  const history = await historyOf(user);

  // Then unfinished and missing tests have no score
  expect(history.daily_test_scores).toEqual([
    70,
    null,
    null,
    null,
    null,
    0,
    null,
  ]);
});

it("rounds the accuracy of the last 7 days' own moves", async () => {
  // Given 2 of 3 own moves right this week, and wrong ones a week ago, tomorrow
  // and for the opponent
  const user = await signedInUser();
  await answerMove(user, true, { offset: -6 });
  await answerMove(user, true);
  await answerMove(user, false);
  await answerMove(user, false, { offset: -7 });
  await answerMove(user, false, { offset: 1 });
  await answerMove(user, false, { position: KEY_AFTER_E4, san: 'e5' });

  // When they get their history
  const history = await historyOf(user);

  // Then only those 3 count
  expect(history.accuracy).toBe(67);
});

it.each([
  ['counts days in a row up to today', [0, -1, -2], 3],
  ['stands until today ends', [-1, -2], 2],
  ['stops at the first gap', [0, -1, -3, -4], 2],
  ['ends after a missed day', [-2, -3], 0],
  ['goes back further than 7 days', [0, -1, -2, -3, -4, -5, -6, -7], 8],
  ['ignores a later day', [1, 0], 1],
])('has a streak that %s', async (_, offsets, streak) => {
  // Given a user who trained on those days
  const user = await signedInUser();
  await trainOn(
    user,
    offsets.map((offset) => [offset, 5]),
  );

  // When they get their history
  const history = await historyOf(user);

  // Then the streak has that many days
  expect(history.streak_days).toBe(streak);
});

it('breaks the streak on a day with no moves', async () => {
  // Given a day stored with 0 moves between two with some
  const user = await signedInUser();
  await trainOn(user, [
    [0, 5],
    [-1, 0],
    [-2, 5],
  ]);

  // When they get their history
  const history = await historyOf(user);

  // Then only today counts
  expect(history.streak_days).toBe(1);
});

it("leaves out other users' training", async () => {
  // Given a user who trained and finished a test today, and another who didn't
  const trained = await signedInUser();
  await trainOn(trained, [[0, 5]]);
  await answerMove(trained, true);
  await insertDailyTest(trained, 0, 80);
  const other = await signedInUser();

  // When the other gets their history
  const history = await historyOf(other);

  // Then it is empty
  expect(history).toEqual(NO_TRAINING);
});

it('refuses a signed-out visitor', async () => {
  // Given a signed-out visitor

  // When they ask for a history
  const { error } = await anonClient().rpc('get_training_history', {
    today: utcDay(),
  });

  // Then it is refused
  expect(error?.code).toBe(PERMISSION_DENIED);
});
