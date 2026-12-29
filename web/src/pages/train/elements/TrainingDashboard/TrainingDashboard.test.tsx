import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { createQueryClient } from '../../../../elements/createQueryClient/createQueryClient';
import { authUserQuery } from '../../../../shared/authUserQuery/authUserQuery';
import { dailyTestQuery } from '../../../../shared/dailyTestQuery/dailyTestQuery';
import { localDay } from '../../../../shared/localDay/localDay';
import { authSettled } from '../../../../tests-shared/authSettled';
import { buildUser } from '../../../../tests-shared/buildUser';
import { queryWrapper } from '../../../../tests-shared/queryWrapper';
import { trainingHistoryQuery } from './elements/useTraining/elements/trainingHistoryQuery/trainingHistoryQuery';
import { TrainingDashboard } from './TrainingDashboard';

async function renderLoading() {
  const client = createQueryClient();
  render(
    <MemoryRouter>
      <TrainingDashboard />
    </MemoryRouter>,
    { wrapper: queryWrapper(client) },
  );
  await authSettled();
  return client;
}

it('links to training, but not to the daily test, while loading', async () => {
  // Given training that is still loading

  // When the dashboard renders
  await renderLoading();

  // Then only the links that don't depend on it show
  expect(screen.getAllByRole('link').map((link) => link.textContent)).toEqual([
    'Choose what to train',
    'Train everything',
  ]);
});

it('labels each stat, with no value, while loading', async () => {
  // Given training that is still loading

  // When the dashboard renders
  await renderLoading();

  // Then every stat has its label and an empty value
  expect(screen.getAllByRole('term').map((term) => term.textContent)).toEqual([
    'Moves trained',
    'Move accuracy',
    'Training streak',
    'Average score',
    'Tests completed',
  ]);
  for (const value of screen.getAllByRole('definition'))
    expect(value).toHaveTextContent(/^$/);
});

it('keeps focus on a Train link when training loads', async () => {
  // Given a Train link focused while training loads
  const client = await renderLoading();
  const trainLink = screen.getByRole('link', { name: 'Train everything' });
  act(() => trainLink.focus());

  // When training loads
  const user = buildUser();
  const today = localDay(new Date());
  act(() => {
    client.setQueryData(dailyTestQuery(user.id, today).queryKey, {
      status: 'not_started',
    });
    client.setQueryData(trainingHistoryQuery(user.id, today).queryKey, {
      moves_trained_by_day: [2, 7],
      daily_test_scores: [null, 80],
      accuracy: 84,
      streak_days: 2,
    });
    client.setQueryData(authUserQuery.queryKey, user);
  });
  expect(await screen.findByText('7 moves trained today')).toBeInTheDocument();

  // Then the link still has focus
  expect(trainLink).toHaveFocus();
});
