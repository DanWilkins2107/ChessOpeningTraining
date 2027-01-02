import type { SupabaseClient } from '@supabase/supabase-js';
import { expect, it } from 'vitest';
import type { TestLine } from '../functions/start-daily-test/TestLine';
import { startOrResumeDailyTest } from '../functions/start-daily-test/startOrResumeDailyTest';
import { admin, signedInUser } from './tests-shared/testUsers';
import { KEY_AT_START } from './tests-shared/positionKeys';
import { utcDay } from './tests-shared/utcDay';

const AFTER_E4_E5 =
  'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1';

type Moves = { san: string; children: Moves }[];
type Tree = { side: string; moves: Moves; start_fen?: string };

const soleLine = ([san, ...rest]: string[]): Moves =>
  san === undefined ? [] : [{ san, children: soleLine(rest) }];

async function repertoireOwner(...trees: Tree[]) {
  const user = await signedInUser();
  for (const [index, tree] of trees.entries()) {
    await user.client
      .from('move_trees')
      .insert({ name: `Tree ${index}`, ...tree })
      .throwOnError();
  }
  return user;
}

const startTestFor = (
  { id, client }: { id: string; client: SupabaseClient },
  day = utcDay(),
) => startOrResumeDailyTest({ admin, callerClient: client }, id, day);

const savedTests = async (ownerId: string) =>
  (
    await admin
      .from('daily_tests')
      .select('day, lines')
      .eq('owner_id', ownerId)
      .order('day')
  ).data;

it("saves and returns ten lines from all the user's trees", async () => {
  // Given a user with a white tree, and a black one from a custom start
  const user = await repertoireOwner(
    { side: 'white', moves: soleLine(['e4', 'e5']) },
    { side: 'black', moves: soleLine(['Nf3', 'Nc6']), start_fen: AFTER_E4_E5 },
  );

  // When they start today's test
  const test = await startTestFor(user);

  // Then it is not started, and its ten lines cover every exercise in both trees
  expect(test).toMatchObject({
    day: utcDay(),
    line_index: 0,
    move_index: 0,
    results: [],
    score: null,
  });
  const lines: TestLine[] = test?.lines;
  const white = {
    side: 'white',
    startFen: `${KEY_AT_START} 0 1`,
    path: ['e4', 'e5'],
  };
  const black = { side: 'black', startFen: AFTER_E4_E5, path: ['Nf3', 'Nc6'] };
  expect(lines).toHaveLength(10);
  expect(lines.slice(0, 4)).toEqual(
    expect.arrayContaining([
      { type: 'line', ...white, askedMoveIndexes: [0] },
      { type: 'otherColour', ...white, askedMoveIndexes: [1] },
      { type: 'line', ...black, askedMoveIndexes: [1] },
      { type: 'otherColour', ...black, askedMoveIndexes: [0] },
    ]),
  );

  // And it is stored
  expect(await savedTests(user.id)).toEqual([{ day: utcDay(), lines }]);
});

it('returns the saved test, with its progress, when started again', async () => {
  // Given a user part way through today's test, who has since changed their tree
  const user = await repertoireOwner({
    side: 'white',
    moves: soleLine(['e4']),
  });
  const first = await startTestFor(user);
  await user.client
    .from('daily_tests')
    .update({ line_index: 3 })
    .eq('day', utcDay())
    .throwOnError();
  await user.client
    .from('move_trees')
    .update({ moves: soleLine(['d4']) })
    .eq('side', 'white')
    .throwOnError();

  // When they start it again
  const again = await startTestFor(user);

  // Then it is the same test, where they left it
  expect(again).toEqual({ ...first, line_index: 3 });
});

it('scores every finished test that has no score', async () => {
  // Given a user who finished yesterday's and today's tests without a score,
  // and left the day before's on its last line
  const user = await repertoireOwner({
    side: 'white',
    moves: soleLine(['e4']),
  });
  const halfRight = [{ type: 'split', outcomes: ['rightFirstTry', 'wrong'] }];
  for (const [day, line_index] of [
    [utcDay(-2), 9],
    [utcDay(-1), 10],
    [utcDay(), 10],
  ] as const) {
    await startTestFor(user, day);
    await user.client
      .from('daily_tests')
      .update({ line_index, results: halfRight })
      .eq('day', day)
      .throwOnError();
  }

  // When they open today's again
  const test = await startTestFor(user);

  // Then it comes back scored
  expect(test).toMatchObject({ day: utcDay(), score: 50 });

  // And only the finished tests have a stored score
  const { data } = await admin
    .from('daily_tests')
    .select('day, score')
    .eq('owner_id', user.id)
    .order('day');
  expect(data).toEqual([
    { day: utcDay(-2), score: null },
    { day: utcDay(-1), score: 50 },
    { day: utcDay(), score: 50 },
  ]);
});

it('gives two tabs starting at once the same test', async () => {
  // Given a user with enough lines that two picks would differ
  const sans = ['a3', 'b3', 'c3', 'd3', 'e3', 'f3', 'g3', 'h3', 'a4', 'b4'];
  const user = await repertoireOwner({
    side: 'black',
    moves: sans.flatMap((san) => soleLine([san, 'e5'])),
  });

  // When two tabs start today's test at once
  const [one, two] = await Promise.all([
    startTestFor(user),
    startTestFor(user),
  ]);

  // Then both get the one that is stored
  expect(two).toEqual(one);
  expect(await savedTests(user.id)).toHaveLength(1);
});

it('starts a separate test each day', async () => {
  // Given a user who started today's test
  const user = await repertoireOwner({
    side: 'white',
    moves: soleLine(['e4']),
  });
  await startTestFor(user);

  // When they start tomorrow's
  const tomorrow = await startTestFor(user, utcDay(1));

  // Then both are stored
  expect(tomorrow?.day).toBe(utcDay(1));
  expect(await savedTests(user.id)).toHaveLength(2);
});

it("saves nothing when the user has no moves, whatever is in others' trees", async () => {
  // Given a user with an empty tree, and another user with moves
  await repertoireOwner({ side: 'white', moves: soleLine(['e4']) });
  const user = await repertoireOwner({ side: 'white', moves: [] });

  // When they start today's test
  const test = await startTestFor(user);

  // Then there is none
  expect(test).toBeNull();
  expect(await savedTests(user.id)).toEqual([]);
});
