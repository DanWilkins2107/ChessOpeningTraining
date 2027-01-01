import { fireEvent, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { failRequestsTo } from '../../tests-shared/failRequestsTo';
import { insertRow } from '../../tests-shared/insertRow';
import { renderSettledAt } from '../../tests-shared/renderAt';
import { createTestUser } from '../../tests-shared/testUser';

afterEach(() => {
  vi.restoreAllMocks();
});

it("starts a session with the ticked trees from the user's move trees", async () => {
  // Given a signed-in user with a filed move tree and one outside any folder
  const trainer = await createTestUser();
  const client = await trainer.signedInClient();
  const folder_id = await insertRow(client, 'folders', { name: 'Sicilian' });
  const najdorf = await insertRow(client, 'move_trees', {
    name: 'Najdorf',
    side: 'black',
    folder_id,
  });
  await insertRow(client, 'move_trees', { name: 'London', side: 'white' });
  await trainer.signIn();
  const router = await renderSettledAt('/train/choose');

  // When they tick the folder and start training
  fireEvent.click(
    await screen.findByRole('checkbox', { name: 'All of Sicilian' }),
  );
  fireEvent.click(screen.getByRole('button', { name: 'Start training' }));

  // Then the session opens with the folder's move tree only
  expect(router.state.location.pathname).toBe('/train/session');
  expect(router.state.location.state).toEqual({
    chosenMoveTreeIds: [najdorf],
  });
});

it.each([
  ['move trees', '/rest/v1/rpc/get_repertoire'],
  ['moves', '/rest/v1/move_trees'],
  ['confidences', '/rest/v1/rpc/get_confidences'],
])('says so when the %s fail to load', async (_, path) => {
  // Given a signed-in user with one failing request
  const failing = await createTestUser();
  await failing.signIn();
  failRequestsTo(path);

  // When they open the page
  await renderSettledAt('/train/choose');

  // Then it says the move trees didn't load, under the page's title
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't load your move trees",
  );
  expect(
    screen.getByRole('heading', { name: 'Select training content' }),
  ).toBeInTheDocument();
});
