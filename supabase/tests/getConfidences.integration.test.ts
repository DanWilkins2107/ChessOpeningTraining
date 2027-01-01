import { expect, it } from 'vitest';
import { admin, anonClient, signedInUser } from './tests-shared/testUsers';
import { PERMISSION_DENIED } from './tests-shared/pgErrorCodes';
import { KEY_AFTER_E4, KEY_AT_START } from './tests-shared/positionKeys';
import { utcDay } from './tests-shared/utcDay';

type Trained = { side: string; position: string; san: string };

const WHITE_E4: Trained = { side: 'white', position: KEY_AT_START, san: 'e4' };
const BLACK_E4: Trained = { side: 'black', position: KEY_AT_START, san: 'e4' };

async function train(ownerId: string, move: Trained, results: boolean[]) {
  const { error } = await admin.from('training_events').insert(
    results.map((correct) => ({
      owner_id: ownerId,
      ...move,
      correct,
      day: utcDay(),
    })),
  );
  if (error) throw error;
}

async function confidencesOf(results: boolean[], move = WHITE_E4) {
  const { id, client } = await signedInUser();
  await train(id, move, results);
  const { data, error } = await client.rpc('get_confidences');
  if (error) throw error;
  return data;
}

it.each([
  ['each right answer adds 1', [true, true, true], 3],
  ['a wrong answer takes 1 off', [true, true, false], 1],
  ['it never goes below 0', [false, false, true], 1],
  ['the user’s own move stops at 5', Array(7).fill(true), 5],
  ['it falls from 5 after a wrong answer', [...Array(7).fill(true), false], 4],
])('folds events in order: %s', async (_, results, expected) => {
  // Given a user who trained 1. e4 as white with these results
  // When they get their confidences
  const found = await confidencesOf(results);

  // Then 1. e4 has the folded confidence
  expect(found).toEqual([{ ...WHITE_E4, confidence: expected }]);
});

it("stops the opponent's move at 2", async () => {
  // Given a black player who answered 1. e4 right four times
  // When they get their confidences
  const found = await confidencesOf(Array(4).fill(true), BLACK_E4);

  // Then the opponent's move is capped at 2
  expect(found).toEqual([{ ...BLACK_E4, confidence: 2 }]);
});

it('keeps each side and move apart', async () => {
  // Given a user who trained 1. e4 as both sides, and 1... e5 as black
  const { id, client } = await signedInUser();
  const blackE5 = { side: 'black', position: KEY_AFTER_E4, san: 'e5' };
  await train(id, WHITE_E4, [true, true, true]);
  await train(id, BLACK_E4, [true]);
  await train(id, blackE5, [true, true, true, true]);

  // When they get their confidences
  const { data } = await client.rpc('get_confidences');

  // Then each move on each side has its own
  expect(data).toEqual(
    expect.arrayContaining([
      { ...WHITE_E4, confidence: 3 },
      { ...BLACK_E4, confidence: 1 },
      { ...blackE5, confidence: 4 },
    ]),
  );
  expect(data).toHaveLength(3);
});

it('returns every confidence past the API’s 1,000-row limit', async () => {
  // Given a user who trained 1,001 different moves
  const { id, client } = await signedInUser();
  const squares = [...'abcdefgh'].flatMap((file) =>
    [...'12345678'].map((rank) => file + rank),
  );
  const moves = squares
    .flatMap((from) => squares.map((to) => `Q${from}${to}`))
    .slice(0, 1001);
  const { error } = await admin.from('training_events').insert(
    moves.map((san) => ({
      owner_id: id,
      ...WHITE_E4,
      san,
      correct: true,
      day: utcDay(),
    })),
  );
  if (error) throw error;

  // When they get their confidences
  const { data } = await client.rpc('get_confidences');

  // Then none are missing
  expect(data).toHaveLength(moves.length);
});

it("leaves out other users' training", async () => {
  // Given a user who trained, and a different signed-in user
  const trainer = await signedInUser();
  await train(trainer.id, WHITE_E4, [true]);
  const { client } = await signedInUser();

  // When the other user gets their confidences
  const { data } = await client.rpc('get_confidences');

  // Then they get none
  expect(data).toEqual([]);
});

it('refuses a signed-out visitor', async () => {
  // Given a signed-out visitor
  // When they get confidences
  const { error } = await anonClient().rpc('get_confidences');

  // Then it is refused
  expect(error?.code).toBe(PERMISSION_DENIED);
});
