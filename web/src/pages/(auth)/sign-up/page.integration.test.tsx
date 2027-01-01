import {
  act,
  cleanup,
  fireEvent,
  screen,
  within,
} from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
  ENDGAMES,
  OPENINGS,
} from '../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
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
  adminClient,
  registerSignUpEmail,
  registerTestUser,
  userWithEmail,
} from '../../../tests-shared/testUser';
import { supabase } from '../../../supabase';

const existing = registerTestUser();
const newEmail = registerSignUpEmail();
const openingEmail = registerSignUpEmail();
const endgameEmail = registerSignUpEmail();
const pickedTreeEmail = registerSignUpEmail();
const unknownTreeEmail = registerSignUpEmail();
const strongPassword = `Aa1!${crypto.randomUUID()}`;

afterEach(() => {
  vi.restoreAllMocks();
});

const signUpButton = () => screen.getByRole('button', { name: 'Sign up' });

const typePassword = (password: string) =>
  fireEvent.change(screen.getByLabelText('Password'), {
    target: { value: password },
  });

function unmetRules() {
  act(() => screen.getByLabelText('Password').focus());
  return within(screen.getByRole('list', { name: 'Password needs' }))
    .getAllByRole('listitem')
    .map((item) => item.textContent)
    .filter((text) => !text?.endsWith('(done)'));
}

async function signUpAt(path: string, email: string) {
  await renderSettledAt(path);
  submitCredentials(signUpButton(), { email, password: strongPassword });
  await screen.findByRole('heading', { name: 'Check your email' });
  cleanup();
}

async function moveTreesAddedFor(email: string) {
  const { id } = await userWithEmail(email);
  const { data, error } = await adminClient
    .from('move_trees')
    .select('name, side, moves, start_fen')
    .eq('owner_id', id);
  if (error) throw error;
  return data;
}

it('sends a signed-in user home', async () => {
  // Given a signed-in user
  await existing.signIn();

  // When they open sign up and the user loads
  const memoryRouter = renderAt('/sign-up');
  await authSettled();

  // Then they are home
  expect(pathOf(memoryRouter)).toBe('/move-trees');
});

it('leaves sign up out of history when sending a signed-in user home', async () => {
  // Given a signed-in user sent home from sign up
  await existing.signIn();
  const memoryRouter = renderAt('/elsewhere', '/sign-up');
  await authSettled();

  // When they go back
  await act(() => memoryRouter.navigate(-1));

  // Then they land where they were before it
  expect(pathOf(memoryRouter)).toBe('/elsewhere');
});

it('signs up a new email and asks them to check it', async () => {
  // Given a signed-out visitor on sign up
  await renderSettledAt('/sign-up');
  // mock-reason: the redirect is the assertion, and the test stack only honours
  // redirects on its allow list, which the test origin is not on, so the email
  // cannot show it. The spy still calls the real client.
  const signUp = vi.spyOn(supabase.auth, 'signUp');

  // When they submit a new email and a password meeting every rule
  submitCredentials(signUpButton(), {
    email: newEmail,
    password: strongPassword,
  });
  expect(unmetRules()).toEqual([]);

  // Then they are asked to check that email, whose link returns to this site
  expect(
    await screen.findByRole('heading', { name: 'Check your email' }),
  ).toBeInTheDocument();
  expect(screen.getByText(newEmail, { exact: false })).toBeInTheDocument();
  expect(signUp).toHaveBeenCalledWith({
    email: newEmail,
    password: strongPassword,
    options: {
      captchaToken: 'stub-token',
      emailRedirectTo: window.location.origin,
    },
  });
});

it.each([
  { tree: OPENINGS[0]!, email: openingEmail },
  { tree: ENDGAMES[0]!, email: endgameEmail },
])('adds the picked move tree, $tree.name', async ({ tree, email }) => {
  // Given a sign up link naming a ready-made move tree

  // When a visitor signs up from it
  await signUpAt(`/sign-up?tree=${tree.id}`, email);

  // Then their account has a copy
  expect(await moveTreesAddedFor(email)).toEqual([
    {
      name: tree.name,
      side: tree.side,
      moves: tree.moves,
      start_fen: tree.startFen ?? null,
    },
  ]);
});

it('keeps only the first picked move tree on the unconfirmed account', async () => {
  // Given a visitor who signed up with a picked move tree
  await signUpAt('/sign-up?tree=italian', pickedTreeEmail);
  const treesAfterFirstSignUp = await moveTreesAddedFor(pickedTreeEmail);
  expect(treesAfterFirstSignUp).toHaveLength(1);

  // When they sign up again with another tree before confirming, once Supabase's
  // one-second gap between emails to an account has passed
  await new Promise((resolve) => setTimeout(resolve, 1100));
  await signUpAt('/sign-up?tree=caro_kann', pickedTreeEmail);

  // Then the account still has only the first tree
  expect(await moveTreesAddedFor(pickedTreeEmail)).toEqual(
    treesAfterFirstSignUp,
  );
});

it('signs up without a move tree when the URL names an unknown one', async () => {
  // Given a sign up link naming no ready-made move tree

  // When a visitor signs up from it
  await signUpAt('/sign-up?tree=nonsense', unknownTreeEmail);

  // Then their account has no tree
  expect(await moveTreesAddedFor(unknownTreeEmail)).toEqual([]);
});

it('treats an already registered email the same as a new one', async () => {
  // Given a signed-out visitor on sign up
  await renderSettledAt('/sign-up');

  // When they submit an email that already has an account
  submitCredentials(signUpButton(), {
    email: existing.credentials.email,
    password: strongPassword,
  });

  // Then they are asked to check that email, with nothing said about the account
  expect(
    await screen.findByRole('heading', { name: 'Check your email' }),
  ).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('ticks off the password rules as they type', async () => {
  // Given a signed-out visitor on sign up, with every rule still to meet
  await renderSettledAt('/sign-up');
  expect(unmetRules()).toHaveLength(5);

  // When they type a password meeting some of the rules
  typePassword('abcdefg1');

  // Then only the rules it misses are left
  expect(unmetRules()).toEqual(['An uppercase letter', 'A symbol']);
});

it.each([
  ['At least 8 characters', 'Abcde1!'],
  ['A lowercase letter', 'ABCDEF1!'],
  ['An uppercase letter', 'abcdef1!'],
  ['A number', 'Abcdefg!'],
  ['A symbol', 'Abcdefg1'],
])(
  'shows the server message for a password missing "%s", the rule left unticked',
  async (rule, password) => {
    // Given a signed-out visitor on sign up, with a password the checklist says
    // misses just this rule
    await renderSettledAt('/sign-up');
    fillCredentials({ email: newEmail, password });

    // When the form is submitted anyway, as it would be if the checklist
    // drifted from the server
    fireEvent.submit(signUpButton().closest('form')!);

    // Then the server refuses it too, and its reason is shown
    expect(unmetRules()).toEqual([rule]);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      /^Password should /,
    );
  },
);

it('keeps sign up disabled while the password misses a rule', async () => {
  // Given a signed-out visitor on sign up
  await renderSettledAt('/sign-up');

  // When they enter an email and a password missing a rule
  fillCredentials({ email: newEmail, password: 'Abcdefg1' });

  // Then they cannot sign up yet
  expect(signUpButton()).toBeDisabled();
});

it('keeps sign up disabled while the email is not valid', async () => {
  // Given a signed-out visitor on sign up
  await renderSettledAt('/sign-up');

  // When they enter a password meeting every rule but no valid email
  fillCredentials({ email: 'not-an-email', password: strongPassword });

  // Then they cannot sign up yet
  expect(signUpButton()).toBeDisabled();
});

it('enables sign up once the email and password are complete', async () => {
  // Given a signed-out visitor on sign up
  await renderSettledAt('/sign-up');

  // When they enter a valid email and a password meeting every rule
  fillCredentials({ email: newEmail, password: strongPassword });

  // Then they can sign up
  expect(signUpButton()).toBeEnabled();
});

it('disables the button until the attempt finishes', async () => {
  // Given a signed-out visitor on sign up
  await renderSettledAt('/sign-up');

  // When they submit an email the browser accepts but the server finds too long
  submitCredentials(signUpButton(), {
    email: `${'a'.repeat(250)}@example.test`,
    password: strongPassword,
  });

  // Then the button is disabled until the error shows
  expect(signUpButton()).toBeDisabled();
  await screen.findByRole('alert');
  await vi.waitFor(() => expect(signUpButton()).toBeEnabled());
});

it('gives a generic error without the browser submitting the form', async () => {
  // Given a signed-out visitor on sign up
  await renderSettledAt('/sign-up');

  // When the empty form is submitted
  const submitted = fireEvent.submit(signUpButton().closest('form')!);

  // Then the browser's own submission is cancelled, and they are asked to retry
  expect(submitted).toBe(false);
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't sign up, try again",
  );
});

it('links to sign in', async () => {
  // Given a signed-out visitor on sign up
  const memoryRouter = await renderSettledAt('/sign-up');

  // When they follow the sign in link
  fireEvent.click(screen.getByRole('link', { name: 'Sign in' }));

  // Then they are at sign in
  expect(pathOf(memoryRouter)).toBe('/sign-in');
});

it('keeps the picked move tree when switching to sign in', async () => {
  // Given a signed-out visitor on sign up, with a picked move tree
  const memoryRouter = await renderSettledAt('/sign-up?tree=italian');

  // When they follow the sign in link
  fireEvent.click(screen.getByRole('link', { name: 'Sign in' }));

  // Then sign in has the tree too
  expect(pathOf(memoryRouter)).toBe('/sign-in?tree=italian');
});

it('keeps sign up disabled until the captcha passes', async () => {
  // Given a signed-out visitor on sign up, with the captcha still checking
  holdCaptcha();
  await renderSettledAt('/sign-up');

  // When they enter a valid email and a password meeting every rule
  fillCredentials({ email: newEmail, password: strongPassword });

  // Then they cannot sign up yet
  expect(signUpButton()).toBeDisabled();
});

it('sends a new captcha token with each attempt', async () => {
  // Given a visitor whose first attempt was refused, for too long an email
  passCaptchaWith('first-token', 'second-token');
  await renderSettledAt('/sign-up');
  // mock-reason: the test stack does not check captcha tokens, so only the call
  // shows them. The spy still calls the real client.
  const signUp = vi.spyOn(supabase.auth, 'signUp');
  submitCredentials(signUpButton(), {
    email: `${'a'.repeat(250)}@example.test`,
    password: strongPassword,
  });
  await vi.waitFor(() => expect(signUpButton()).toBeEnabled());

  // When they try again
  fireEvent.click(signUpButton());

  // Then each attempt sent its own token
  expect(
    signUp.mock.calls.map(([{ options }]) => options?.captchaToken),
  ).toEqual(['first-token', 'second-token']);
  await vi.waitFor(() => expect(signUp).toHaveResolvedTimes(2));
});
