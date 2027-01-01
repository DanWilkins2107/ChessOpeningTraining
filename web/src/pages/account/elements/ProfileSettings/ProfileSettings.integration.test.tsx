import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { holdFirstRequest } from '../../tests-shared/heldRequest';
import {
  isProfilesRequest,
  turnOffSettingFor,
} from '../../tests-shared/profiles';
import { failRequestsTo } from '../../../../tests-shared/failRequestsTo';
import { renderAt, renderSettledAt } from '../../../../tests-shared/renderAt';
import { createTestUser } from '../../../../tests-shared/testUser';
import { supabase } from '../../../../supabase';

afterEach(() => {
  vi.restoreAllMocks();
});

const toggle = () => screen.getByRole('switch', { name: 'Animate pieces' });

const hintsToggle = () =>
  screen.getByRole('switch', { name: 'Show move hints' });

const loadedToggle = () =>
  screen.findByRole('switch', { name: 'Animate pieces' });

const loadedHintsToggle = () =>
  screen.findByRole('switch', { name: 'Show move hints' });

const SUSPENSE_MIN_STALE_MS = 1000;

function expectBothLabels() {
  expect(screen.getByText('Animate pieces')).toBeInTheDocument();
  expect(screen.getByText('Show move hints')).toBeInTheDocument();
}

const pause = (ms: number) =>
  act(() => new Promise((resolve) => setTimeout(resolve, ms)));

async function renderFor(user: Awaited<ReturnType<typeof createTestUser>>) {
  await user.signIn();
  return renderSettledAt('/account');
}

function recordSaves({ holdFirst = false } = {}) {
  const realFetch = window.fetch;
  const saves: boolean[] = [];
  let release: (answer?: Response) => void = () => {};
  const released = new Promise<Response | void>(
    (resolve) => (release = resolve),
  );
  if (!holdFirst) release();
  // mock-reason: the local server keeps no count of requests, and answers too
  // fast for a save to still be in flight at the next click. Every request is
  // sent for real, unless the held one is released with its own answer.
  vi.spyOn(window, 'fetch').mockImplementation(async (input, init) => {
    if (isProfilesRequest(input) && init?.method === 'POST') {
      saves.push(JSON.parse(String(init.body)).animate_pieces);
      const answer = saves.length === 1 && (await released);
      if (answer) return answer;
    }
    return realFetch(input, init);
  });
  return { saves, release };
}

async function turnOffAndHoldSave(
  user: Awaited<ReturnType<typeof createTestUser>>,
) {
  await renderFor(user);
  const { saves, release } = recordSaves({ holdFirst: true });
  fireEvent.click(await loadedToggle());
  await vi.waitFor(() => expect(saves).toEqual([false]));
  return { saves, release };
}

async function savedSettings() {
  const { data, error } = await supabase
    .from('profiles')
    .select('animate_pieces, show_move_hints')
    .single();
  if (error) throw error;
  return data;
}

const savedAnimatePieces = async () => (await savedSettings()).animate_pieces;

it('shows every setting as loading before the user loads', async () => {
  // Given a signed-in user
  const arriving = await createTestUser();
  await arriving.signIn();

  // When the page first renders, before their session has been read
  renderAt('/account');

  // Then the labels show straight away, each with a sign that it is loading
  expectBothLabels();
  expect(
    screen.getAllByRole('status', { name: 'Loading your setting' }),
  ).toHaveLength(2);
  expect(await loadedToggle()).toBeInTheDocument();
});

it('shows a placeholder until the setting loads', async () => {
  // Given a signed-in user, whose setting request is held
  const firstVisit = await createTestUser();
  const request = holdFirstRequest(isProfilesRequest);

  // When the toggle renders
  await renderFor(firstVisit);
  await request.sent();

  // Then the labels show, but no switch yet, only a sign that it is loading
  expectBothLabels();
  expect(screen.queryByRole('switch')).not.toBeInTheDocument();
  expect(
    screen.getAllByRole('status', { name: 'Loading your setting' }),
  ).toHaveLength(2);
  await request.answer();
  await loadedToggle();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

it('animates pieces for a user who never changed the setting', async () => {
  // Given a user with no saved setting
  const firstVisit = await createTestUser();

  // When the toggle loads
  await renderFor(firstVisit);

  // Then it is on
  expect(await loadedToggle()).toBeChecked();
});

it('shows a setting saved earlier', async () => {
  // Given a user who turned animation off before
  const savedOff = await createTestUser();
  await turnOffSettingFor(savedOff, 'animate_pieces');

  // When the toggle loads
  await renderFor(savedOff);

  // Then it is off
  expect(await loadedToggle()).not.toBeChecked();
});

it('shows move hints for a user who never changed the setting', async () => {
  // Given a user with no saved setting
  const firstVisit = await createTestUser();

  // When the toggles load
  await renderFor(firstVisit);

  // Then move hints are on
  expect(await loadedHintsToggle()).toBeChecked();
});

it('shows move hints turned off earlier', async () => {
  // Given a user who turned move hints off before
  const hintsOff = await createTestUser();
  await turnOffSettingFor(hintsOff, 'show_move_hints');

  // When the toggles load
  await renderFor(hintsOff);

  // Then move hints are off, and animation still on
  expect(await loadedHintsToggle()).not.toBeChecked();
  expect(toggle()).toBeChecked();
});

it('turns move hints off and says Saved', async () => {
  // Given a user on the toggles
  const hidingHints = await createTestUser();
  await renderFor(hidingHints);

  // When they turn move hints off
  fireEvent.click(await loadedHintsToggle());

  // Then it shows off straight away, and says Saved once the profile says so
  expect(await loadedHintsToggle()).not.toBeChecked();
  expect(await screen.findByRole('status')).toHaveTextContent('Saved');
  expect(await savedSettings()).toEqual({
    animate_pieces: true,
    show_move_hints: false,
  });
});

it('keeps one setting when saving the other', async () => {
  // Given a user who turned animation off and saw it saved
  const turningBothOff = await createTestUser();
  await renderFor(turningBothOff);
  fireEvent.click(await loadedToggle());
  await screen.findByRole('status');

  // When they turn move hints off too
  fireEvent.click(await loadedHintsToggle());

  // Then both are saved off
  await vi.waitFor(async () =>
    expect(await savedSettings()).toEqual({
      animate_pieces: false,
      show_move_hints: false,
    }),
  );
});

it('turns off at once, and saves after a pause', async () => {
  // Given a user on the toggle
  const turningOff = await createTestUser();
  await renderFor(turningOff);
  const { saves } = recordSaves();

  // When they turn it off
  fireEvent.click(await loadedToggle());

  // Then it shows off straight away, and the profile says so soon after
  expect(toggle()).not.toBeChecked();
  expect(saves).toEqual([]);
  await vi.waitFor(async () => expect(await savedAnimatePieces()).toBe(false));
  expect(saves).toEqual([false]);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('says Saved once saved, until the next click', async () => {
  // Given a user on the toggle
  const confirming = await createTestUser();
  await renderFor(confirming);

  // When they turn it off
  fireEvent.click(await loadedToggle());

  // Then it says Saved only once the save returns
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
  expect(await screen.findByRole('status')).toHaveTextContent('Saved');

  // And the note goes when they click again
  fireEvent.click(toggle());
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
  expect(await screen.findByRole('status')).toHaveTextContent('Saved');
});

it('saves only once the clicks stop', async () => {
  // Given a user on the toggle
  const clickingOnAndOff = await createTestUser();
  await renderFor(clickingOnAndOff);
  const { saves } = recordSaves();

  // When they turn it off, and after a moment on and off again
  fireEvent.click(await loadedToggle());
  await pause(300);
  fireEvent.click(toggle());
  fireEvent.click(toggle());

  // Then nothing is saved until they stop, and then only off
  await pause(350);
  expect(saves).toEqual([]);
  await vi.waitFor(() => expect(saves).toEqual([false]));
});

it('saves nothing when a click is undone', async () => {
  // Given a user on the toggle
  const undoing = await createTestUser();
  await renderFor(undoing);
  const { saves } = recordSaves();

  // When they turn it off and straight back on
  fireEvent.click(await loadedToggle());
  fireEvent.click(toggle());

  // Then it is on, and nothing was sent
  await pause(700);
  expect(toggle()).toBeChecked();
  expect(saves).toEqual([]);
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

it('saves over a setting already saved', async () => {
  // Given a user who turned animation off
  const turningBackOn = await createTestUser();
  await renderFor(turningBackOn);
  fireEvent.click(await loadedToggle());
  await vi.waitFor(async () => expect(await savedAnimatePieces()).toBe(false));

  // When they turn it on again
  fireEvent.click(toggle());

  // Then the profile says to animate
  await vi.waitFor(async () => expect(await savedAnimatePieces()).toBe(true));
});

it('sends a later choice only after the save in flight', async () => {
  // Given a user whose save of off is in flight
  const clickingDuringSave = await createTestUser();
  const { saves, release } = await turnOffAndHoldSave(clickingDuringSave);

  // When they click on and off, then on, while it waits
  fireEvent.click(toggle());
  fireEvent.click(toggle());
  await pause(700);
  expect(saves).toEqual([false]);
  fireEvent.click(toggle());
  await pause(700);
  expect(saves).toEqual([false]);
  release();

  // Then their last choice is sent once the first save returns
  await vi.waitFor(async () => expect(await savedAnimatePieces()).toBe(true));
  expect(saves).toEqual([false, true]);
});

it('keeps saying Saved after a click during a quick save', async () => {
  // Given a user whose save of off is in flight
  const clickingDuringSave = await createTestUser();
  const { saves, release } = await turnOffAndHoldSave(clickingDuringSave);

  // When they turn it back on just before the save returns
  fireEvent.click(toggle());
  release();

  // Then it says Saved, and still does after the usual delay before a save
  expect(await screen.findByRole('status')).toHaveTextContent('Saved');
  await pause(700);
  expect(screen.getByRole('status')).toHaveTextContent('Saved');
  expect(toggle()).toBeChecked();
  expect(await savedAnimatePieces()).toBe(true);
  expect(saves).toEqual([false, true]);
});

it('shows what is stored after clicks during a save that fails', async () => {
  // Given a user whose save of off is in flight
  const clickingDuringFailure = await createTestUser();
  const { saves, release } = await turnOffAndHoldSave(clickingDuringFailure);

  // When they click on and off before it fails
  fireEvent.click(toggle());
  fireEvent.click(toggle());
  release(Response.json({ message: 'Server down' }, { status: 500 }));

  // Then it goes back on, says so, and sends nothing more
  expect(await screen.findByRole('alert')).toHaveTextContent('Not saved');
  await pause(700);
  expect(screen.getByRole('alert')).toHaveTextContent('Not saved');
  expect(toggle()).toBeChecked();
  expect(saves).toEqual([false]);
});

it('shows a saved choice straight away on coming back', async () => {
  // Given a user who turned animation off and saw it saved
  const comingBack = await createTestUser();
  const memoryRouter = await renderFor(comingBack);
  fireEvent.click(await loadedToggle());
  await screen.findByRole('status');

  // When they leave and come back, with the setting request held
  await act(() => memoryRouter.navigate('/'));
  await pause(SUSPENSE_MIN_STALE_MS);
  const request = holdFirstRequest(isProfilesRequest);
  await act(() => memoryRouter.navigate('/account'));

  // Then it shows off before the setting reloads, with move hints still on
  await request.sent();
  expect(toggle()).not.toBeChecked();
  expect(hintsToggle()).toBeChecked();
  await request.answer();
});

it('says so when the setting fails to load', async () => {
  // Given a user, and a server that fails the profile request
  const failing = await createTestUser();
  failRequestsTo('/rest/v1/profiles', 'GET');

  // When the toggle renders
  await renderFor(failing);

  // Then one message says so in place of the settings
  const alerts = await screen.findAllByRole('alert');
  expect(alerts.map((alert) => alert.textContent)).toEqual([
    "Couldn't load your settings, try again",
  ]);
  expect(screen.queryByText('Animate pieces')).not.toBeInTheDocument();
  expect(screen.queryByText('Show move hints')).not.toBeInTheDocument();
  expect(screen.queryByRole('switch')).not.toBeInTheDocument();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

it('tries again after the settings failed to load on a board', async () => {
  // Given a user whose saved settings failed to load on a board
  const failedOnBoard = await createTestUser();
  await turnOffSettingFor(failedOnBoard, 'animate_pieces');
  failRequestsTo('/rest/v1/profiles', 'GET');
  await failedOnBoard.signIn();
  const memoryRouter = await renderSettledAt('/daily-test');
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't load your test",
  );

  // When the server recovers and they open their account page
  vi.restoreAllMocks();
  await act(() => memoryRouter.navigate('/account'));

  // Then their saved settings load
  expect(await loadedToggle()).not.toBeChecked();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('turns back on and says so when saving fails', async () => {
  // Given a user on the toggle, and a server that fails the save
  const failing = await createTestUser();
  await renderFor(failing);
  const box = await loadedToggle();
  failRequestsTo('/rest/v1/profiles', 'POST');

  // When they turn it off
  fireEvent.click(box);

  // Then it is on again, with a generic message
  expect(await screen.findByRole('alert')).toHaveTextContent('Not saved');
  expect(toggle()).toBeChecked();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();

  // And the message goes when they try again
  vi.restoreAllMocks();
  fireEvent.click(toggle());
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  await vi.waitFor(async () => expect(await savedAnimatePieces()).toBe(false));
});
