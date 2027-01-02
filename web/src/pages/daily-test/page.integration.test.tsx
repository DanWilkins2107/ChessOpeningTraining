import { act, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { localDay } from '../../shared/localDay/localDay';
import { playSquares } from '../../tests-shared/playBoard';
import { renderSettledAt } from '../../tests-shared/renderAt';
import { START_FEN } from '../../tests-shared/startPosition';
import { adminClient, createTestUser } from '../../tests-shared/testUser';

afterEach(() => {
  vi.restoreAllMocks();
});

const SERVER_WAIT = { timeout: 5000 };

const lines = Array.from({ length: 10 }, () => ({
  type: 'line',
  side: 'white',
  startFen: START_FEN,
  path: ['e4'],
  askedMoveIndexes: [0],
}));

async function storedTest(ownerId: string) {
  const { data, error } = await adminClient
    .from('daily_tests')
    .select('day, lines, line_index, move_index, results, score')
    .eq('owner_id', ownerId)
    .single();
  if (error) throw error;
  return data;
}

async function signInWithTodaysTest(progress: object = {}) {
  const tester = await createTestUser();
  const { error } = await adminClient.from('daily_tests').insert({
    owner_id: tester.user.id,
    day: localDay(new Date()),
    lines,
    ...progress,
  });
  if (error) throw error;
  await tester.signIn();
  const realFetch = window.fetch;
  // mock-reason: the test stack runs without the edge runtime, so
  // start-daily-test can't be called for real. Every other request is real.
  vi.spyOn(window, 'fetch').mockImplementation(async (input, init) =>
    String(input).endsWith('/functions/v1/start-daily-test')
      ? Response.json({ test: await storedTest(tester.user.id) })
      : realFetch(input, init),
  );
  return tester.user.id;
}

it('saves each answer, and shows the progress on the test cards', async () => {
  // Given a signed-in user with a test for today
  const userId = await signInWithTodaysTest();
  const router = await renderSettledAt('/train');
  expect(
    await screen.findByText('0 of 10 done', {}, SERVER_WAIT),
  ).toBeInTheDocument();
  await act(() => router.navigate('/daily-test'));
  await screen.findByText('Line 1 of 10', {}, SERVER_WAIT);

  // When they guess wrong, then play the first line's only move
  playSquares('d2', 'd4');
  playSquares('e2', 'e4');

  // Then both answers are stored
  await waitFor(
    async () =>
      expect(await storedTest(userId)).toMatchObject({
        line_index: 1,
        move_index: 0,
        results: [
          {
            type: 'line',
            correctMoves: ['e4'],
            outcomes: ['wrong'],
            missed: false,
          },
        ],
      }),
    SERVER_WAIT,
  );

  // And the cards show one line done
  for (const [path, progress] of [
    ['/train', '1 of 10 done'],
    ['/move-trees', "You've done 1 of 10 lines in your daily test"],
  ]) {
    await act(() => router.navigate(path));
    expect(
      await screen.findByText(progress, {}, SERVER_WAIT),
    ).toBeInTheDocument();
  }
}, 15_000);

it('saves the score with the last answer, and shows the test as done', async () => {
  // Given a signed-in user on the last line of today's test, half right so far
  const userId = await signInWithTodaysTest({
    line_index: 9,
    results: Array.from({ length: 9 }, (_, index) => ({
      type: 'line',
      correctMoves: ['e4'],
      outcomes: [index < 4 ? 'rightFirstTry' : 'wrong'],
      missed: false,
    })),
  });
  const router = await renderSettledAt('/daily-test');
  await screen.findByText('Line 10 of 10', {}, SERVER_WAIT);

  // When they play its only move
  playSquares('e2', 'e4');

  // Then the score is stored
  await waitFor(
    async () =>
      expect(await storedTest(userId)).toMatchObject({
        line_index: 10,
        score: 50,
      }),
    SERVER_WAIT,
  );

  // And the cards show the test as done
  for (const [path, text] of [
    ['/train', 'Score: 50%'],
    ['/move-trees', "You've not trained any moves today"],
  ]) {
    await act(() => router.navigate(path));
    expect(await screen.findByText(text, {}, SERVER_WAIT)).toBeInTheDocument();
  }
}, 15_000);
