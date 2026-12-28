import { act, fireEvent, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { authSettled } from '../../tests-shared/authSettled';
import { pathOf, renderAt } from '../../tests-shared/renderAt';
import { registerTestUser } from '../../tests-shared/testUser';

const { signIn } = registerTestUser();

const accountLink = () => screen.getByRole('link', { name: 'Account' });

it('wraps pages in the root layout', () => {
  // Given the router

  // When it renders /
  renderAt('/');

  // Then the header is there
  expect(screen.getByRole('link', { name: 'ChessTrees' })).toBeInTheDocument();
});

it('shows a protected page while the user is still loading', () => {
  // Given the user not yet loaded

  // When the router renders the move trees page
  renderAt('/move-trees');

  // Then it shows the page
  expect(
    screen.getByRole('heading', { name: 'Move trees' }),
  ).toBeInTheDocument();
});

it('shows a protected page to a signed-in user', async () => {
  // Given a signed-in user
  await signIn();

  // When the router renders the move trees page and the user loads
  renderAt('/move-trees');
  await authSettled();

  // Then it shows the page
  expect(
    screen.getByRole('heading', { name: 'Move trees' }),
  ).toBeInTheDocument();
});

it('lands a signed-in user on the move trees page from the home path', async () => {
  // Given a signed-in user
  await signIn();

  // When the router renders the home path and the user loads
  const memoryRouter = renderAt('/');
  await authSettled();

  // Then they are on the move trees page
  expect(pathOf(memoryRouter)).toBe('/move-trees');
  expect(
    screen.getByRole('heading', { name: 'Move trees' }),
  ).toBeInTheDocument();
});

it('shows the account page to a signed-in user', async () => {
  // Given a signed-in user
  await signIn();

  // When the router renders the account page and the user loads
  renderAt('/account');
  await authSettled();

  // Then it shows the account page
  expect(screen.getByRole('heading', { name: 'Account' })).toBeInTheDocument();
});

it('opens the move trees page from the header link for a signed-in user', async () => {
  // Given a signed-in user on the account page
  await signIn();
  const memoryRouter = renderAt('/account');
  await authSettled();

  // When they follow the Move trees link
  fireEvent.click(screen.getByRole('link', { name: 'Move trees' }));

  // Then they are on the move trees page
  expect(pathOf(memoryRouter)).toBe('/move-trees');
  expect(
    screen.getByRole('heading', { name: 'Move trees' }),
  ).toBeInTheDocument();
});

it('shows a move tree page to a signed-in user', async () => {
  // Given a signed-in user
  await signIn();

  // When the router renders a move tree path and the user loads
  renderAt('/tree/ab12');
  await authSettled();

  // Then it shows the move tree page
  expect(screen.getByRole('region', { name: 'Move tree' })).toBeInTheDocument();
});

it('opens the training page from the header link for a signed-in user', async () => {
  // Given a signed-in user on the account page
  await signIn();
  const memoryRouter = renderAt('/account');
  await authSettled();

  // When they follow the Training link
  fireEvent.click(screen.getByRole('link', { name: 'Training' }));

  // Then they are on the training page
  expect(pathOf(memoryRouter)).toBe('/train');
  expect(screen.getByRole('heading', { name: 'Training' })).toBeInTheDocument();
});

it('shows the page for choosing what to train to a signed-in user', async () => {
  // Given a signed-in user
  await signIn();

  // When the router renders its path and the user loads
  renderAt('/train/choose');
  await authSettled();

  // Then it shows the page
  expect(
    screen.getByRole('heading', { name: 'Select training content' }),
  ).toBeInTheDocument();
});

it('shows the daily test to a signed-in user', async () => {
  // Given a signed-in user
  await signIn();

  // When the router renders the daily test and the user loads
  renderAt('/daily-test');
  await authSettled();

  // Then it shows the daily test
  expect(
    screen.getByRole('heading', { name: 'Daily test' }),
  ).toBeInTheDocument();
});

it('shows the training session to a signed-in user', async () => {
  // Given a signed-in user
  await signIn();

  // When the router renders the training session and the user loads
  renderAt('/train/session');
  await authSettled();

  // Then it shows the training session
  expect(screen.getByRole('heading', { name: 'Training' })).toBeInTheDocument();
});

it('sends a signed-out visitor from a move tree page to sign in', async () => {
  // Given a signed-out visitor

  // When they open a move tree page. Its board suspends for good, so the
  // redirect only flushes once act is awaited.
  let memoryRouter!: ReturnType<typeof renderAt>;
  await act(async () => {
    memoryRouter = renderAt('/tree/ab12');
  });
  await authSettled();

  // Then they are at sign in, carrying the move tree path
  expect(pathOf(memoryRouter)).toBe('/sign-in?next=%2Ftree%2Fab12');
});

it('shows the header links on a protected page while the user is loading', () => {
  // Given the user not yet loaded

  // When the router renders a protected page
  renderAt('/move-trees');

  // Then the header links show straight away
  expect(screen.getByRole('link', { name: 'Move trees' })).toBeInTheDocument();
  expect(accountLink()).toBeInTheDocument();
});

it('leaves the header links off a public page, even when signed in', async () => {
  // Given a signed-in user
  await signIn();

  // When they open a public page and the user loads
  renderAt('/no-such-page');
  await authSettled();

  // Then neither header link is on offer
  expect(
    screen.queryByRole('link', { name: 'Move trees' }),
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole('link', { name: 'Account' }),
  ).not.toBeInTheDocument();
});

it('opens the account page from the header link for a signed-in user', async () => {
  // Given a signed-in user on the home page
  await signIn();
  const memoryRouter = renderAt('/');
  await authSettled();

  // When they follow the Account link
  fireEvent.click(accountLink());

  // Then they are on the account page
  expect(pathOf(memoryRouter)).toBe('/account');
  expect(screen.getByRole('heading', { name: 'Account' })).toBeInTheDocument();
});

it.each(['/sign-in', '/sign-in?signedOut=done'])(
  'leaves the Account link off %s for a signed-out visitor',
  async (path) => {
    // Given a signed-out visitor

    // When they open the sign-in page
    renderAt(path);
    await authSettled();

    // Then the header offers no Account link
    expect(
      screen.queryByRole('link', { name: 'Account' }),
    ).not.toBeInTheDocument();
  },
);

it('sends a signed-out visitor from the account page to sign in', async () => {
  // Given a signed-out visitor

  // When they open the account page
  const memoryRouter = renderAt('/account');
  await authSettled();

  // Then they are at sign in, carrying the account path
  expect(pathOf(memoryRouter)).toBe('/sign-in?next=%2Faccount');
});

it('sends a signed-out visitor to sign in with their path and query', async () => {
  // Given a signed-out visitor

  // When they open a protected page with a query
  const memoryRouter = renderAt('/move-trees?folder=ab12');
  await authSettled();

  // Then they are at sign in, carrying the path and query
  expect(pathOf(memoryRouter)).toBe(
    '/sign-in?next=%2Fmove-trees%3Ffolder%3Dab12',
  );
});

it('leaves the protected page out of history when redirecting', async () => {
  // Given a signed-out visitor redirected from a protected page
  const memoryRouter = renderAt('/elsewhere', '/account');
  await authSettled();

  // When they go back
  await act(() => memoryRouter.navigate(-1));

  // Then they land where they were before it
  expect(pathOf(memoryRouter)).toBe('/elsewhere');
});

it('keeps unknown paths public for signed-out visitors', async () => {
  // Given a signed-out visitor

  // When they open an unknown path
  const memoryRouter = renderAt('/no-such-page');
  await authSettled();

  // Then they stay on it
  expect(pathOf(memoryRouter)).toBe('/no-such-page');
});

it('keeps sign in public for signed-out visitors', async () => {
  // Given a signed-out visitor

  // When they open sign in
  const memoryRouter = renderAt('/sign-in');
  await authSettled();

  // Then they stay on it
  expect(pathOf(memoryRouter)).toBe('/sign-in');
  expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
});

it('keeps sign up public for signed-out visitors', async () => {
  // Given a signed-out visitor

  // When they open sign up
  const memoryRouter = renderAt('/sign-up');
  await authSettled();

  // Then they stay on it
  expect(pathOf(memoryRouter)).toBe('/sign-up');
  expect(screen.getByRole('heading', { name: 'Sign up' })).toBeInTheDocument();
});

it('shows the not-found page for an unknown path', () => {
  // Given the router

  // When it renders an unknown path
  renderAt('/no-such-page');

  // Then it shows not found
  expect(
    screen.getByRole('heading', { name: 'Page not found' }),
  ).toBeInTheDocument();
});
