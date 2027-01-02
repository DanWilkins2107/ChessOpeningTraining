import { fireEvent, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { wait } from '../../tests-shared/playBoard';
import { pathOf, renderAt } from '../../tests-shared/renderAt';

afterEach(() => {
  vi.useRealTimers();
});

const pressButton = (name: string | RegExp) =>
  fireEvent.click(screen.getByRole('button', { name }));

// Found by text, as searching the whole board by role each time is slow.
const buildTree = () => {
  while (!screen.queryByText('Start training')) {
    fireEvent.click(screen.getByText(/Play it for me|Add another reply/));
    // Long enough for the slower reply at a split.
    wait(2200);
  }
  fireEvent.click(screen.getByText('Start training'));
};

const heading = () => screen.getByRole('heading', { level: 1 }).textContent;

const currentStep = () =>
  screen
    .getAllByRole('listitem')
    .find((item) => item.getAttribute('aria-current') === 'step')?.textContent;

it('goes from the welcome to signing up', () => {
  // Given the start of onboarding
  vi.useFakeTimers();
  renderAt('/get-started');
  const seen = [[currentStep(), heading()]];

  // When they pick a rating and a tree, then finish every other step
  const pickRating = () => pressButton('Under 800');
  const pickTree = () => pressButton(/Italian Game/);
  const pressNext = () => pressButton('Next');
  for (const finish of [pickRating, pickTree, buildTree, pressNext]) {
    finish();
    seen.push([currentStep(), heading()]);
  }

  // Then each step showed in turn, ending in a link to sign up
  expect(seen).toEqual([
    ['Welcome', 'Let’s create your first move tree'],
    ['Pick', 'Pick your first move tree'],
    ['Build', 'Build your move tree'],
    ['Train', 'Train: Introduction to the Italian Game'],
    ['Keep it', 'Great job!'],
  ]);
  expect(
    screen.getByRole('link', { name: 'Sign up for free' }),
  ).toHaveAttribute('href', '/sign-up?tree=italian');
});

it('highlights the rating the landing page asked for', () => {
  // Given a rating in the URL

  // When onboarding opens
  renderAt('/get-started?rating=over_1500');

  // Then only that rating is highlighted
  expect(
    screen
      .getAllByRole('button', { pressed: true })
      .map(({ textContent }) => textContent),
  ).toEqual(['1500+']);
});

it.each([
  ['New to Chess', 'new_to_chess'],
  ['Under 800', 'under_800'],
  ['800–1500', '800_to_1500'],
  ['1500+', 'over_1500'],
])('moves on when they pick %s', (label, level) => {
  // Given the start of onboarding
  const memoryRouter = renderAt('/get-started');

  // When they pick a rating
  pressButton(label);

  // Then they are picking a tree, and the URL holds their rating
  expect(pathOf(memoryRouter)).toBe(`/get-started?level=${level}&step=pick`);
});

it('offers trees for their rating', () => {
  // Given a rating in the URL
  const memoryRouter = renderAt('/get-started?rating=over_1500');

  // When they confirm it and pick a tree only that rating gets
  pressButton('1500+');
  pressButton(/Queen's Gambit/);

  // Then they build a tree for that rating, and the URL holds their answers
  expect(
    screen.getByText(/^Introduction to the Queen's Gambit/),
  ).toBeInTheDocument();
  expect(pathOf(memoryRouter)).toBe(
    '/get-started?rating=over_1500&level=over_1500&step=build&tree=queens_gambit',
  );
});

it('goes back a step and keeps the answers', () => {
  // Given a tree being trained
  const memoryRouter = renderAt(
    '/get-started?level=under_800&tree=scholars_mate&step=train',
  );

  // When they go back
  fireEvent.click(screen.getByRole('link', { name: '← Back' }));

  // Then the same tree is being built
  expect(screen.getByText("Stopping Scholar's Mate")).toBeInTheDocument();
  expect(pathOf(memoryRouter)).toBe(
    '/get-started?level=under_800&tree=scholars_mate&step=build',
  );
});

it('can be skipped to sign up instead of picking a tree', () => {
  // Given trees to pick from
  const memoryRouter = renderAt('/get-started?level=under_800&step=pick');

  // When they skip
  fireEvent.click(screen.getByRole('link', { name: 'Skip to sign up' }));

  // Then they can sign up
  expect(pathOf(memoryRouter)).toBe('/sign-up');
});

it('has no way back from the first step', () => {
  // Given onboarding

  // When it opens
  renderAt('/get-started');

  // Then there is no back link
  expect(screen.queryByRole('link', { name: '← Back' })).toBeNull();
});

it('leaves focus alone when it opens', () => {
  // Given onboarding

  // When it opens
  renderAt('/get-started');

  // Then nothing is focused
  expect(document.body).toHaveFocus();
});

it.each([
  ['Next', 'button', 'Keep it'],
  ['← Back', 'link', 'Build'],
])('moves focus to the new step after %s', (name, role, step) => {
  // Given a tree being trained, with focus on a control
  renderAt('/get-started?level=under_800&tree=scholars_mate&step=train');
  const control = screen.getByRole(role, { name });
  control.focus();

  // When it is pressed
  fireEvent.click(control);

  // Then focus is on the new step
  expect(screen.getByRole('region', { name: step })).toHaveFocus();
});
