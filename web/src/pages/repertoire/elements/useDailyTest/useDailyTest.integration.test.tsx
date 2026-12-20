import type { SupabaseClient } from '@supabase/supabase-js';
import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from 'react-error-boundary';
import { afterEach, expect, it, vi } from 'vitest';
import { createQueryClient } from '../../../../elements/createQueryClient/createQueryClient';
import { LoadBoundary } from '../../../../shared/LoadBoundary/LoadBoundary';
import { authSettled } from '../../../../tests-shared/authSettled';
import { LoadError, Loading } from '../../../../tests-shared/loadStates';
import { createTestUser } from '../../../../tests-shared/testUser';
import { localDay } from '../localDay/localDay';
import { useDailyTest } from './useDailyTest';

afterEach(() => {
  vi.restoreAllMocks();
});

const dailyTestLines = Array.from({ length: 10 }, (_, line) => ({ line }));

async function startTest(client: SupabaseClient, day = localDay(new Date())) {
  const { error } = await client
    .from('daily_tests')
    .insert({ day, lines: dailyTestLines });
  if (error) throw error;
}

async function answerLines(client: SupabaseClient, lineIndex: number) {
  const { error } = await client
    .from('daily_tests')
    .update({ line_index: lineIndex })
    .eq('day', localDay(new Date()));
  if (error) throw error;
}

async function finishTest(client: SupabaseClient, score: number) {
  const { error } = await client
    .from('daily_tests')
    .update({ line_index: 10, score })
    .eq('day', localDay(new Date()));
  if (error) throw error;
}

function DailyTestStatus() {
  return JSON.stringify(useDailyTest());
}

async function renderDailyTest() {
  render(
    <QueryClientProvider client={createQueryClient()}>
      <LoadBoundary Loading={Loading} LoadError={LoadError}>
        <DailyTestStatus />
      </LoadBoundary>
    </QueryClientProvider>,
  );
  await authSettled();
}

it('reads a day with no test as not started', async () => {
  // Given a signed-in user who only started yesterday's test
  const user = await createTestUser();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  await startTest(await user.signedInClient(), localDay(yesterday));
  await user.signIn();

  // When the hook loads today's test
  await renderDailyTest();

  // Then today's is not started
  expect(
    await screen.findByText('{"status":"not-started"}'),
  ).toBeInTheDocument();
});

it('reads a started test with no score as in progress', async () => {
  // Given a signed-in user who has answered 3 lines of today's test
  const user = await createTestUser();
  const client = await user.signedInClient();
  await startTest(client);
  await answerLines(client, 3);
  await user.signIn();

  // When the hook loads today's test
  await renderDailyTest();

  // Then it is in progress with 3 lines done
  expect(
    await screen.findByText('{"status":"in-progress","linesDone":3}'),
  ).toBeInTheDocument();
});

it('reads a scored test as done with its score', async () => {
  // Given a signed-in user who finished today's test with 80
  const user = await createTestUser();
  const client = await user.signedInClient();
  await startTest(client);
  await finishTest(client, 80);
  await user.signIn();

  // When the hook loads today's test
  await renderDailyTest();

  // Then it is done with that score
  expect(
    await screen.findByText('{"status":"done","score":80}'),
  ).toBeInTheDocument();
});

it("throws the server's error when today's test fails to load", async () => {
  // Given a signed-in user whose daily test request fails
  const failing = await createTestUser();
  await failing.signIn();
  const realFetch = window.fetch;
  // mock-reason: daily_tests reads only the caller's own rows, so the local
  // server cannot be made to fail the read on demand.
  vi.spyOn(window, 'fetch').mockImplementation((input, init) =>
    String(input).includes('/rest/v1/daily_tests')
      ? Promise.resolve(
          Response.json({ message: 'permission denied' }, { status: 403 }),
        )
      : realFetch(input, init),
  );

  // When the hook renders inside an error boundary
  render(
    <QueryClientProvider client={createQueryClient()}>
      <ErrorBoundary fallbackRender={({ error }) => JSON.stringify(error)}>
        <DailyTestStatus />
      </ErrorBoundary>
    </QueryClientProvider>,
  );
  await authSettled();

  // Then the boundary catches the server's error
  expect(await screen.findByText(/permission denied/)).toBeInTheDocument();
});
