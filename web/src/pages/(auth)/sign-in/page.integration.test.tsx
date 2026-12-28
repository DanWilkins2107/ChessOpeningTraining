import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { authSettled } from '../../../tests-shared/authSettled';
import {
  holdCaptcha,
  passCaptchaWith,
} from '../../../tests-shared/captchaChecks';
import {
  fillCredentials,
  submitCredentials,
} from '../../../tests-shared/credentialsForm';
import {
  pathOf,
  renderAt,
  renderSettledAt,
} from '../../../tests-shared/renderAt';
import {
  createTestUser,
  registerTestUser,
} from '../../../tests-shared/testUser';
import { supabase } from '../../../supabase';

const confirmed = registerTestUser();

afterEach(() => {
  vi.restoreAllMocks();
});

const signInButton = () => screen.getByRole('button', { name: 'Sign in' });

it('shows the form while the user is still loading', async () => {
  // Given a signed-in user not yet loaded
  await confirmed.signIn();

  // When sign in renders
  const memoryRouter = renderAt('/sign-in?next=%2Fmove-trees');

  // Then it shows the form without navigating
  expect(signInButton()).toBeInTheDocument();
  expect(pathOf(memoryRouter)).toBe('/sign-in?next=%2Fmove-trees');
});

it('sends a signed-in user to their return path', async () => {
  // Given a signed-in user
  await confirmed.signIn();

  // When they open sign in with a return path and the user loads
  const memoryRouter = renderAt('/sign-in?next=%2Fmove-trees%3Fline%3Dab12');
  await authSettled();

  // Then they are at the return path
  expect(pathOf(memoryRouter)).toBe('/move-trees?line=ab12');
});

it('leaves sign in out of history when sending a signed-in user on', async () => {
  // Given a signed-in user sent on from sign in
  await confirmed.signIn();
  const memoryRouter = renderAt('/elsewhere', '/sign-in?next=%2Fmove-trees');
  await authSettled();

  // When they go back
  await act(() => memoryRouter.navigate(-1));

  // Then they land where they were before it
  expect(pathOf(memoryRouter)).toBe('/elsewhere');
});

it('signs in and returns to the return path', async () => {
  // Given a signed-out visitor on sign in with a return path
  const memoryRouter = renderAt('/sign-in?next=%2Fmove-trees%3Ffolder%3Dab12');
  await authSettled();

  // When they submit correct credentials
  submitCredentials(signInButton(), confirmed.credentials);

  // Then they are signed in at the return path
  expect(
    await screen.findByRole('heading', { name: 'Move trees' }),
  ).toBeInTheDocument();
  expect(pathOf(memoryRouter)).toBe('/move-trees?folder=ab12');
});

it('signs in without the browser submitting the form', async () => {
  // Given a signed-out visitor on sign in
  await renderSettledAt('/sign-in');

  // When the form is submitted
  const submitted = fireEvent.submit(signInButton().closest('form')!);

  // Then the browser's own submission is cancelled
  expect(submitted).toBe(false);
  await screen.findByRole('alert');
});

it('keeps sign in disabled while the email is not valid', async () => {
  // Given a signed-out visitor on sign in
  await renderSettledAt('/sign-in');

  // When they enter a password but no valid email
  fillCredentials({ email: 'not-an-email', password: crypto.randomUUID() });

  // Then they cannot sign in yet
  expect(signInButton()).toBeDisabled();
});

it('keeps sign in disabled while the password is empty', async () => {
  // Given a signed-out visitor on sign in
  await renderSettledAt('/sign-in');

  // When they enter a valid email but no password
  fillCredentials({ ...confirmed.credentials, password: '' });

  // Then they cannot sign in yet
  expect(signInButton()).toBeDisabled();
});

it('enables sign in once the email and password are entered', async () => {
  // Given a signed-out visitor on sign in
  await renderSettledAt('/sign-in');

  // When they enter a valid email and a password
  fillCredentials(confirmed.credentials);

  // Then they can sign in
  expect(signInButton()).toBeEnabled();
});

it('disables the button until the attempt finishes', async () => {
  // Given a signed-out visitor on sign in
  await renderSettledAt('/sign-in');

  // When they submit
  submitCredentials(signInButton(), {
    ...confirmed.credentials,
    password: crypto.randomUUID(),
  });

  // Then the button is disabled until the error shows
  expect(signInButton()).toBeDisabled();
  await screen.findByRole('alert');
  await vi.waitFor(() => expect(signInButton()).toBeEnabled());
});

it.each([
  [
    'a wrong password',
    () => ({ ...confirmed.credentials, password: crypto.randomUUID() }),
  ],
  [
    'an email with no account',
    () => ({
      email: `nobody-${crypto.randomUUID()}@example.test`,
      password: crypto.randomUUID(),
    }),
  ],
])('gives the same error for %s', async (_case, credentials) => {
  // Given a signed-out visitor on sign in
  await renderSettledAt('/sign-in');

  // When they submit the credentials
  submitCredentials(signInButton(), credentials());

  // Then the error does not say which part was wrong
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Incorrect email or password',
  );
});

it('links to sign up', async () => {
  // Given a signed-out visitor on sign in
  const memoryRouter = renderAt('/sign-in');
  await authSettled();

  // When they follow the sign up link
  fireEvent.click(screen.getByRole('link', { name: 'Sign up' }));

  // Then they are at sign up
  expect(pathOf(memoryRouter)).toBe('/sign-up');
});

it('keeps the picked move tree when switching to sign up', async () => {
  // Given a signed-out visitor on sign in, with a picked move tree
  const memoryRouter = await renderSettledAt('/sign-in?tree=italian');

  // When they follow the sign up link
  fireEvent.click(screen.getByRole('link', { name: 'Sign up' }));

  // Then sign up has the tree too
  expect(pathOf(memoryRouter)).toBe('/sign-up?tree=italian');
});

it('asks for email confirmation when the password matches', async () => {
  // Given a signed-out visitor on sign in, with an unconfirmed account
  const unconfirmed = await createTestUser({ emailConfirmed: false });
  await renderSettledAt('/sign-in');

  // When they submit its correct credentials
  submitCredentials(signInButton(), unconfirmed.credentials);

  // Then they are asked to confirm their email
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Confirm your email first',
  );
});

it('keeps sign in disabled until the captcha passes', async () => {
  // Given a signed-out visitor on sign in, with the captcha still checking
  holdCaptcha();
  await renderSettledAt('/sign-in');

  // When they enter a valid email and a password
  fillCredentials(confirmed.credentials);

  // Then they cannot sign in yet
  expect(signInButton()).toBeDisabled();
});

it('sends a new captcha token with each attempt', async () => {
  // Given a visitor whose first attempt was refused
  passCaptchaWith('first-token', 'second-token');
  await renderSettledAt('/sign-in');
  // mock-reason: the test stack does not check captcha tokens, so only the call
  // shows them. The spy still calls the real client.
  const signIn = vi.spyOn(supabase.auth, 'signInWithPassword');
  submitCredentials(signInButton(), {
    ...confirmed.credentials,
    password: crypto.randomUUID(),
  });
  await vi.waitFor(() => expect(signInButton()).toBeEnabled());

  // When they try again
  fireEvent.click(signInButton());

  // Then each attempt sent its own token
  expect(
    signIn.mock.calls.map(([{ options }]) => options?.captchaToken),
  ).toEqual(['first-token', 'second-token']);
  await vi.waitFor(() => expect(signIn).toHaveResolvedTimes(2));
});
