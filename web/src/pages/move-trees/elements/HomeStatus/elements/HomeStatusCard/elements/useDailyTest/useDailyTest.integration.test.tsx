import type { SupabaseClient } from '@supabase/supabase-js';
import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from 'react-error-boundary';
import { afterEach, expect, it, vi } from 'vitest';
import { createQueryClient } from '../../../../../../../../elements/createQueryClient/createQueryClient';
import { LoadBoundary } from '../../../../../../../../shared/LoadBoundary/LoadBoundary';
import { authSettled } from '../../../../../../../../tests-shared/authSettled';
import {
  LoadError,
  Loading,
} from '../../../../../../../../tests-shared/loadStates';
import {
  adminClient,
  createTestUser,
} from '../../../../../../../../tests-shared/testUser';
import { localDay } from '../../../../../../../../shared/localDay/localDay';
import { useDailyTest } from './useDailyTest';
import { failRequestsTo } from '../../../../../../../../tests-shared/failRequestsTo';

afterEach(() => {
  vi.restoreAllMocks();
});

const dailyTestLines = Array.from({ length: 10 }, (_, line) => ({ line }));

async function startTest(ownerId: string, day = localDay(new Date())) {
  // Tests are created only by the server.
  const { error } = await adminClient
    .from('daily_tests')
    .insert({ owner_id: ownerId, day, lines: dailyTestLines });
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
  await startTest(user.user.id, localDay(yesterday));
  await user.signIn();

  // When the hook loads today's test
  await renderDailyTest();

  // Then today's is not started
  expect(
    await screen.findByText('{"status":"not_started"}'),
  ).toBeInTheDocument();
});

it('reads a started test with no score as in progress', async () => {
  // Given a signed-in user who has answered 3 lines of today's test
  const user = await createTestUser();
  const client = await user.signedInClient();
  await startTest(user.user.id);
  await answerLines(client, 3);
  await user.signIn();

  // When the hook loads today's test
  await renderDailyTest();

  // Then it is in progress with 3 lines done
  expect(
    await screen.findByText('{"status":"in_progress","linesDone":3}'),
  ).toBeInTheDocument();
});

it('reads a scored test as done with its score', async () => {
  // Given a signed-in user who finished today's test with 80
  const user = await createTestUser();
  const client = await user.signedInClient();
  await startTest(user.user.id);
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
  failRequestsTo('/rest/v1/daily_tests');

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
  expect(await screen.findByText(/Server down/)).toBeInTheDocument();
});
