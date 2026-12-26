import { screen, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { localDay } from '../../shared/localDay/localDay';
import { failRequestsTo } from '../../tests-shared/failRequestsTo';
import { renderSettledAt } from '../../tests-shared/renderAt';
import { START_KEY } from '../../tests-shared/startPosition';
import { adminClient, createTestUser } from '../../tests-shared/testUser';

afterEach(() => {
  vi.restoreAllMocks();
});

async function insertTraining(
  table: 'training_days' | 'training_events' | 'daily_tests',
  rows: object[],
) {
  // Training is written only by the server.
  const { error } = await adminClient.from(table).insert(rows);
  if (error) throw error;
}

const statValues = () =>
  screen.getAllByRole('definition').map(({ textContent }) => textContent);

it("shows the user's own training and today's test", async () => {
  // Given a user who trained 3 moves today, 2 of them right, and has done 4
  // lines of today's test
  const trainer = await createTestUser();
  const owner_id = trainer.user.id;
  const day = localDay(new Date());
  await insertTraining('training_days', [{ owner_id, day, moves_trained: 3 }]);
  await insertTraining(
    'training_events',
    [true, true, false].map((correct) => ({
      owner_id,
      side: 'white',
      position: START_KEY,
      san: 'e4',
      correct,
      day,
    })),
  );
  await insertTraining('daily_tests', [
    {
      owner_id,
      day,
      lines: Array.from({ length: 10 }, (_, line) => ({ line })),
      line_index: 4,
    },
  ]);
  await trainer.signIn();

  // When they open the training page
  await renderSettledAt('/train');

  // Then the test, the Train card, the chart and the stats show it
  expect(await screen.findByText('4 of 10 done')).toBeInTheDocument();
  expect(screen.getByText('3 moves trained today')).toBeInTheDocument();
  expect(
    within(screen.getByRole('figure', { name: /Moves trained/ })).getByRole(
      'img',
      { name: /: 3$/ },
    ),
  ).toBeInTheDocument();
  expect(statValues()).toEqual(['3', '67%', '1 day', '–', '0']);
});

it('is empty, with links to start, for a user who never trained', async () => {
  // Given a new user
  const starting = await createTestUser();
  await starting.signIn();

  // When they open the training page
  await renderSettledAt('/train');

  // Then there is no training yet, and each link goes to its page
  expect(await screen.findByText('0 moves trained today')).toBeInTheDocument();
  expect(statValues()).toEqual(['0', '–', '0 days', '–', '0']);
  const linkPath = (name: string) =>
    screen.getByRole('link', { name }).getAttribute('href');
  expect(linkPath('Start test')).toBe('/daily-test');
  expect(linkPath('Choose what to train')).toBe('/train/choose');
  expect(linkPath('Train everything')).toBe('/train/session');
});

it.each(['/rest/v1/rpc/get_training_history', '/rest/v1/daily_tests'])(
  'says so when %s fails to load',
  async (path) => {
    // Given a signed-in user for whom that request fails
    const failing = await createTestUser();
    await failing.signIn();
    failRequestsTo(path);

    // When they open the training page
    await renderSettledAt('/train');

    // Then a generic message shows under the page's title
    expect(await screen.findByRole('alert')).toHaveTextContent(
      "Couldn't load your training",
    );
    expect(
      screen.getByRole('heading', { name: 'Training' }),
    ).toBeInTheDocument();
  },
);
