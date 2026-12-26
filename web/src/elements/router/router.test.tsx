import { fireEvent, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { pathOf, renderAt } from '../../tests-shared/renderAt';
import { Account } from '../../pages/account/page';
import { HeaderNav } from './elements/RootLayout/elements/HeaderNav/HeaderNav';

// mock-reason: no real page crashes on demand, so a test makes this one throw.
vi.mock('../../pages/account/page', { spy: true });
// mock-reason: the real header doesn't crash on demand, so a test makes it throw.
vi.mock('./elements/RootLayout/elements/HeaderNav/HeaderNav', { spy: true });

const crash = () => {
  throw new Error('Test crash');
};

const crashHeading = () =>
  screen.queryByRole('heading', { name: 'Something went wrong' });

beforeEach(() => {
  // mock-reason: React and the router log every crash, which would bury real errors.
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.resetAllMocks();
});

it('sends the old repertoire link to the move trees page', () => {
  // Given a link from before the page moved

  // When the router renders it
  const memoryRouter = renderAt('/repertoire');

  // Then the page shows at its new path
  expect(pathOf(memoryRouter)).toBe('/move-trees');
  expect(
    screen.getByRole('heading', { name: 'Move trees' }),
  ).toBeInTheDocument();
});

it('keeps the header and its links when a page crashes', () => {
  // Given an account page that crashes
  vi.mocked(Account).mockImplementation(crash);

  // When the router renders it
  renderAt('/account');

  // Then the crash page shows under the full header
  expect(crashHeading()).toBeInTheDocument();
  const header = within(screen.getByRole('banner'));
  expect(header.getByRole('link', { name: 'Move trees' })).toBeInTheDocument();
  expect(header.getByRole('link', { name: 'Account' })).toBeInTheDocument();
});

it('leaves the crash page by a header link', () => {
  // Given a crashed account page
  vi.mocked(Account).mockImplementation(crash);
  const memoryRouter = renderAt('/account');

  // When the Move trees link is followed
  fireEvent.click(screen.getByRole('link', { name: 'Move trees' }));

  // Then the repertoire replaces the crash page
  expect(pathOf(memoryRouter)).toBe('/move-trees');
  expect(crashHeading()).not.toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Move trees' }),
  ).toBeInTheDocument();
});

it('shows only the app name in the header when the header crashes', () => {
  // Given a header that crashes
  vi.mocked(HeaderNav).mockImplementation(crash);

  // When the router renders a page
  renderAt('/account');

  // Then the crash page shows under a header with just the app name
  expect(crashHeading()).toBeInTheDocument();
  const links = within(screen.getByRole('banner')).getAllByRole('link');
  expect(links.map((link) => link.textContent)).toEqual([
    'Chess Opening Training',
  ]);
});

it('leaves the app name link to the browser when the header crashes', () => {
  // Given a crashed header
  vi.mocked(HeaderNav).mockImplementation(crash);
  const memoryRouter = renderAt('/account');

  // When the app name is clicked
  const leftToBrowser = fireEvent.click(
    screen.getByRole('link', { name: 'Chess Opening Training' }),
  );

  // Then the router doesn't handle it, so the browser loads the page afresh
  expect(leftToBrowser).toBe(true);
  expect(pathOf(memoryRouter)).toBe('/account');
});
