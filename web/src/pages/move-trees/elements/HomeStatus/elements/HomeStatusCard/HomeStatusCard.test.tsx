import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import type { DailyTestState } from '../../../../../../shared/DailyTestState/DailyTestState';
import { localDay } from '../../../../../../shared/localDay/localDay';
import { homeStatusClient } from '../../../../tests-shared/homeStatusClient';
import { HomeStatusCard } from './HomeStatusCard';

const TODAY = localDay(new Date());
const EARLIER_DAY = '2020-01-01';
const DONE = { status: 'done', score: 80 } as const;

function renderCard(...seed: Parameters<typeof homeStatusClient>) {
  render(
    <QueryClientProvider client={homeStatusClient(...seed)}>
      <MemoryRouter>
        <HomeStatusCard />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

it.each<[string, DailyTestState]>([
  ["You've not started your daily test", { status: 'not_started' }],
  [
    "You've done 3 of 10 lines in your daily test",
    { status: 'in_progress', linesDone: 3 },
  ],
])('says "%s" even after training today', (heading, test) => {
  // Given a user who trained today without finishing the test

  // When the card renders
  renderCard(test, { day: TODAY, moves_trained: 12 });

  // Then it is about the test and links to Training
  expect(screen.getByRole('region', { name: heading })).toHaveClass(
    'home-card-ink',
  );
  expect(screen.getByRole('link', { name: 'Go to Training' })).toHaveAttribute(
    'href',
    '/train',
  );
});

it.each([
  ["You've trained 12 moves today", { day: TODAY, moves_trained: 12 }],
  ["You've trained 1 move today", { day: TODAY, moves_trained: 1 }],
  [
    "You've not trained any moves today",
    { day: EARLIER_DAY, moves_trained: 12 },
  ],
  ["You've not trained any moves today", null],
])('says "%s" once the test is done', (heading, lastTrainingDay) => {
  // Given a user who finished today's test

  // When the card renders
  renderCard(DONE, lastTrainingDay);

  // Then it counts only today's moves and links to Training
  expect(screen.getByRole('region', { name: heading })).toHaveClass(
    'home-card-accent',
  );
  expect(screen.getByRole('link', { name: 'Go to Training' })).toHaveAttribute(
    'href',
    '/train',
  );
});
