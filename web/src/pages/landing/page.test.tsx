import { fireEvent, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { pathOf, renderAt, renderSettledAt } from '../../tests-shared/renderAt';
import { setReducedMotion } from '../../tests-shared/setReducedMotion';
import { RATING_LEVELS } from './router.constants';

beforeEach(() => setReducedMotion(false));

afterEach(() => {
  vi.restoreAllMocks();
});

const followLink = (name: string) =>
  fireEvent.click(screen.getByRole('link', { name }));

it.each([
  { path: '/', version: 'general' },
  ...RATING_LEVELS.filter(
    ({ path }) => !['/new-to-chess', '/under-800', '/800-1500'].includes(path),
  ).map(({ path, label }) => ({ path, version: label })),
])(
  'shows a signed-out visitor the $version version at $path',
  async ({ path, version }) => {
    // Given a signed-out visitor

    // When they open that path
    await renderSettledAt(path);

    // Then every section below the top one shows that version, in order
    expect(
      screen.getAllByText(/ version$/).map((note) => note.textContent),
    ).toEqual([
      `Why should you use ___, ${version} version`,
      `Rest of the page, ${version} version`,
    ]);
  },
);

it('shows the 800-1500 lessons instead of a placeholder', async () => {
  await renderSettledAt('/800-1500');

  expect(
    screen.getByText(
      /full opening lines, as well as the checkmates and endgames that finish them/,
    ),
  ).toBeInTheDocument();
  expect(screen.getByText(/French Defence/)).toBeInTheDocument();
  expect(screen.queryByText(/^Why should you use/)).not.toBeInTheDocument();
});

it.each([
  { path: '/new-to-chess', text: /^Chess has a lot to learn/ },
  { path: '/under-800', text: /climbing the rating ladder/ },
])('shows $path its own "Why" section', async ({ path, text }) => {
  // Given a signed-out visitor

  // When they open that level's version
  await renderSettledAt(path);

  // Then its "Why" section replaces the placeholder
  expect(
    screen.getByRole('heading', { name: 'Why use ChessTrees?' }),
  ).toBeInTheDocument();
  expect(screen.getByText(text)).toBeInTheDocument();
  expect(screen.queryByText(/^Why should you use/)).not.toBeInTheDocument();
});

it('shows nothing until it knows whether the visitor is signed in', () => {
  // Given a visitor whose session is still loading

  // When the home page first renders
  renderAt('/');

  // Then neither the page nor the Sign in link shows yet
  expect(screen.getByRole('main')).toBeEmptyDOMElement();
  expect(
    screen.queryByRole('link', { name: 'Sign in' }),
  ).not.toBeInTheDocument();
});

it('switches from one rating to another', async () => {
  // Given a visitor on the under 800 version
  const memoryRouter = await renderSettledAt('/under-800');

  // When they pick 1500+
  followLink('1500+');

  // Then they are on the 1500+ version, with it marked as picked
  expect(pathOf(memoryRouter)).toBe('/1500-plus');
  expect(screen.getByRole('link', { current: 'page' })).toHaveTextContent(
    '1500+',
  );
});

it('goes back to the general version when the rating is cleared', async () => {
  // Given a visitor on the 800–1500 version
  const memoryRouter = await renderSettledAt('/800-1500');

  // When they clear their rating
  followLink('Clear your rating');

  // Then they are on the general version, with nothing left to clear
  expect(pathOf(memoryRouter)).toBe('/');
  expect(
    screen.queryByRole('link', { name: 'Clear your rating' }),
  ).not.toBeInTheDocument();
});

it.each([
  { how: 'smoothly', reduced: false, behavior: 'smooth' },
  { how: 'instantly with reduced motion', reduced: true, behavior: 'auto' },
])('scrolls $how to "Why" on a pick', async ({ reduced, behavior }) => {
  // Given a visitor on the general version
  setReducedMotion(reduced);
  // mock-reason: jsdom doesn't lay pages out, so nothing really scrolls.
  const scroll = vi.spyOn(Element.prototype, 'scrollIntoView');
  await renderSettledAt('/');

  // When they pick a rating
  followLink('1500+');

  // Then the "Why" section scrolls into view
  expect(scroll.mock.contexts).toEqual([
    screen.getByText(/^Why should you use/).parentElement,
  ]);
  expect(scroll).toHaveBeenCalledWith({ behavior });
});

it('offers sign in from the header, on the landing page only', async () => {
  // Given a signed-out visitor on the landing page
  const memoryRouter = await renderSettledAt('/');

  // When they follow the Sign in link
  followLink('Sign in');

  // Then they are at sign in, where the header no longer offers it
  expect(pathOf(memoryRouter)).toBe('/sign-in');
  expect(
    screen.queryByRole('link', { name: 'Sign in' }),
  ).not.toBeInTheDocument();
});

it.each(['/', ...RATING_LEVELS.map(({ path }) => path)])(
  'starts and ends %s with a link to sign up',
  async (path) => {
    // Given a signed-out visitor

    // When they open that path
    await renderSettledAt(path);

    // Then both Get Started links go to sign up
    expect(
      screen
        .getAllByRole('link', { name: 'Get Started' })
        .map((link) => link.getAttribute('href')),
    ).toEqual(['/sign-up', '/sign-up']);
  },
);
