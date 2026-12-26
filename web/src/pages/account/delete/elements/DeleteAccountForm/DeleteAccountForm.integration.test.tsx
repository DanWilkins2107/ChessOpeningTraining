import { fireEvent, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
  holdCaptcha,
  passCaptchaWith,
} from '../../../../../tests-shared/captchaChecks';
import { pathOf, renderSettledAt } from '../../../../../tests-shared/renderAt';
import {
  createTestUser,
  registerTestUser,
} from '../../../../../tests-shared/testUser';
import { supabase } from '../../../../../supabase';

const keeping = registerTestUser();

const HASHING_WAIT = { timeout: 3000 };

afterEach(() => {
  vi.restoreAllMocks();
});

const deleteButton = () =>
  screen.findByRole('button', { name: 'Delete account' }, HASHING_WAIT);

async function enterPassword(password: string) {
  fireEvent.change(await screen.findByLabelText('Password', {}, HASHING_WAIT), {
    target: { value: password },
  });
}

async function deleteWith(password: string) {
  await enterPassword(password);
  fireEvent.click(await deleteButton());
}

const refusal = () => screen.findByRole('alert', {}, HASHING_WAIT);

const deletedNotice = () =>
  vi.waitFor(
    () =>
      expect(screen.getByRole('status')).toHaveTextContent('Account deleted'),
    HASHING_WAIT,
  );

const signedOut = () =>
  vi.waitFor(async () => {
    const { data } = await supabase.auth.getSession();
    expect(data.session).toBeNull();
  }, HASHING_WAIT);

async function signedInOnDeletePage(user: Pick<typeof keeping, 'signIn'>) {
  await user.signIn();
  return renderSettledAt('/account/delete');
}

function failTheDeleteRequest() {
  const realFetch = window.fetch;
  // mock-reason: the test stack cannot be made to fail the delete on demand.
  // Only that request is failed; everything else is real.
  vi.spyOn(window, 'fetch').mockImplementation((input, init) =>
    String(input).includes('/rpc/delete_own_account')
      ? Promise.resolve(Response.json({ code: '500' }, { status: 500 }))
      : realFetch(input, init),
  );
}

it('keeps delete disabled until a password is entered', async () => {
  // Given a signed-in user

  // When they open the delete account page
  await signedInOnDeletePage(keeping);

  // Then they cannot delete yet
  expect(await deleteButton()).toBeDisabled();
});

it('refuses a wrong password and keeps the account', async () => {
  // Given a signed-in user on their delete account page
  const memoryRouter = await signedInOnDeletePage(keeping);

  // When they confirm with the wrong password
  await deleteWith('not-their-password');

  // Then they are told, and stay signed in on their delete account page
  expect(await refusal()).toHaveTextContent('Incorrect password');
  expect(pathOf(memoryRouter)).toBe('/account/delete');
});

it('disables delete until the attempt finishes', async () => {
  // Given a signed-in user on their delete account page
  await signedInOnDeletePage(keeping);

  // When they confirm with the wrong password
  await deleteWith('not-their-password');

  // Then the button is disabled until the error shows
  expect(await deleteButton()).toBeDisabled();
  await refusal();
  await vi.waitFor(async () => expect(await deleteButton()).toBeEnabled());
});

it('says so when the server fails to delete the account', async () => {
  // Given a signed-in user, and a server that fails the delete
  const memoryRouter = await signedInOnDeletePage(keeping);
  failTheDeleteRequest();

  // When they confirm with their password
  await deleteWith(keeping.credentials.password);

  // Then they are asked to try again, still on their delete account page
  expect(await refusal()).toHaveTextContent(
    "Couldn't delete your account, try again",
  );
  expect(pathOf(memoryRouter)).toBe('/account/delete');
});

it('gives an error without the browser submitting the form', async () => {
  // Given a signed-in user on their delete account page
  await signedInOnDeletePage(keeping);

  // When the empty form is submitted
  const submitted = fireEvent.submit((await deleteButton()).closest('form')!);

  // Then the browser's own submission is cancelled
  expect(submitted).toBe(false);
  await refusal();
});

it('deletes the account', async () => {
  // Given a signed-in user on their delete account page
  const user = await createTestUser();
  await signedInOnDeletePage(user);

  // When they confirm with their password
  await deleteWith(user.credentials.password);
  await deletedNotice();
  await signedOut();

  // Then the account no longer signs in
  const { error } = await supabase.auth.signInWithPassword(user.credentials);
  expect(error?.code).toBe('invalid_credentials');
});

it('says the account was deleted on the sign-in page', async () => {
  // Given a signed-in user on their delete account page
  const user = await createTestUser();
  const memoryRouter = await signedInOnDeletePage(user);

  // When they confirm with their password
  await deleteWith(user.credentials.password);

  // Then the sign-in page says so
  await deletedNotice();
  expect(pathOf(memoryRouter)).toBe('/sign-in?signedOut=accountDeleted');
});

it('signs them out', async () => {
  // Given a signed-in user on their delete account page
  const user = await createTestUser();
  await signedInOnDeletePage(user);

  // When they confirm with their password
  await deleteWith(user.credentials.password);

  // Then this device's session is gone
  await signedOut();
});

it('leaves no way back to the delete account page', async () => {
  // Given a user who deleted their account
  const user = await createTestUser();
  const memoryRouter = await signedInOnDeletePage(user);
  await deleteWith(user.credentials.password);
  await deletedNotice();
  await signedOut();

  // When they go back
  await memoryRouter.navigate(-1);

  // Then the delete account page is not in their history
  expect(pathOf(memoryRouter)).not.toBe('/account/delete');
});

it('keeps delete disabled until the captcha passes', async () => {
  // Given a signed-in user on their delete account page, with the captcha still
  // checking
  holdCaptcha();
  await signedInOnDeletePage(keeping);

  // When they enter their password
  await enterPassword(keeping.credentials.password);

  // Then they cannot delete yet
  expect(await deleteButton()).toBeDisabled();
});

it('sends a new captcha token with each attempt', async () => {
  // Given a signed-in user whose first attempt was refused
  passCaptchaWith('first-token', 'second-token');
  await signedInOnDeletePage(keeping);
  // mock-reason: the test stack does not check captcha tokens, so only the call
  // shows them. The spy still calls the real client.
  const confirm = vi.spyOn(supabase.auth, 'signInWithPassword');
  await deleteWith('not-their-password');
  await refusal();
  await vi.waitFor(async () => expect(await deleteButton()).toBeEnabled());

  // When they try again
  fireEvent.click(await deleteButton());

  // Then each attempt sent its own token
  await vi.waitFor(() => expect(confirm).toHaveResolvedTimes(2), HASHING_WAIT);
  expect(
    confirm.mock.calls.map(([{ options }]) => options?.captchaToken),
  ).toEqual(['first-token', 'second-token']);
});
