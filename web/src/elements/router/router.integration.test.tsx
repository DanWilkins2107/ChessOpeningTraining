import { act, fireEvent, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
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
  expect(screen.getByRole('banner')).toBeInTheDocument();
});

it('shows a protected page while the user is still loading', () => {
  // Given the user not yet loaded

  // When the router renders the repertoire
  renderAt('/repertoire');

  // Then it shows the page
  expect(
    screen.getByRole('heading', { name: 'Repertoire' }),
  ).toBeInTheDocument();
});

it('shows a protected page to a signed-in user', async () => {
  // Given a signed-in user
  await signIn();

  // When the router renders the repertoire and the user loads
  renderAt('/repertoire');
  await authSettled();

  // Then it shows the page
  expect(
    screen.getByRole('heading', { name: 'Repertoire' }),
  ).toBeInTheDocument();
});

it('lands a signed-in user on the repertoire from the home path', async () => {
  // Given a signed-in user
  await signIn();

  // When the router renders the home path and the user loads
  const memoryRouter = renderAt('/');
  await authSettled();

  // Then they are on the repertoire
  expect(pathOf(memoryRouter)).toBe('/repertoire');
  expect(
    screen.getByRole('heading', { name: 'Repertoire' }),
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

it('opens the repertoire from the header link for a signed-in user', async () => {
  // Given a signed-in user on the account page
  await signIn();
  const memoryRouter = renderAt('/account');
  await authSettled();

  // When they follow the Repertoire link
  fireEvent.click(screen.getByRole('link', { name: 'Repertoire' }));

  // Then they are on the repertoire page
  expect(pathOf(memoryRouter)).toBe('/repertoire');
  expect(
    screen.getByRole('heading', { name: 'Repertoire' }),
  ).toBeInTheDocument();
});

it('shows a folder page to a signed-in user', async () => {
  // Given a signed-in user
  await signIn();

  // When the router renders a folder path and the user loads
  renderAt('/repertoire/ab12');
  await authSettled();

  // Then it shows the folder page
  expect(screen.getByRole('region', { name: 'Folder' })).toBeInTheDocument();
});

it('sends a signed-out visitor from a folder page to sign in', async () => {
  // Given a signed-out visitor

  // When they open a folder page
  const memoryRouter = renderAt('/repertoire/ab12');
  await authSettled();

  // Then they are at sign in, carrying the folder path
  expect(pathOf(memoryRouter)).toBe('/sign-in?next=%2Frepertoire%2Fab12');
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
  renderAt('/repertoire');

  // Then the header links show straight away
  expect(screen.getByRole('link', { name: 'Repertoire' })).toBeInTheDocument();
  expect(accountLink()).toBeInTheDocument();
});

it('leaves the signed-in links off a public page, signed in or not', async () => {
  // Given a signed-in user
  await signIn();

  // When they open a public page and the user loads
  renderAt('/no-such-page');
  await authSettled();

  // Then only the account link is on offer
  expect(
    screen.queryByRole('link', { name: 'Repertoire' }),
  ).not.toBeInTheDocument();
  expect(accountLink()).toBeInTheDocument();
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

it('asks a signed-out visitor pressing Account to sign in first', async () => {
  // Given a signed-out visitor on a public page
  const memoryRouter = renderAt('/sign-in');
  await authSettled();

  // When they press Account in the header
  fireEvent.click(accountLink());

  // Then they are asked to sign in, carrying the account path back
  await vi.waitFor(() =>
    expect(pathOf(memoryRouter)).toBe('/sign-in?next=%2Faccount'),
  );
});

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
  const memoryRouter = renderAt('/repertoire?folder=ab12');
  await authSettled();

  // Then they are at sign in, carrying the path and query
  expect(pathOf(memoryRouter)).toBe(
    '/sign-in?next=%2Frepertoire%3Ffolder%3Dab12',
  );
});

it('leaves the protected page out of history when redirecting', async () => {
  // Given a signed-out visitor redirected from a protected page
  const memoryRouter = renderAt('/elsewhere', '/');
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
