import { fireEvent, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { wait } from '../../tests-shared/playBoard';
import { pathOf, renderAt } from '../../tests-shared/renderAt';

afterEach(() => {
  vi.useRealTimers();
});

const pressNext = () =>
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));

// Found by text, as searching the whole board by role each time is slow.
const buildTree = () => {
  while (!screen.queryByText('Start training')) {
    fireEvent.click(screen.getByText('Play it for me'));
    wait(900);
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

  // When every step is finished
  for (const finish of [pressNext, pressNext, buildTree, pressNext]) {
    finish();
    seen.push([currentStep(), heading()]);
  }

  // Then each step showed in turn, ending in a link to sign up
  expect(seen).toEqual([
    ['Welcome', 'Let’s create your first move tree'],
    ['Pick', 'Pick your first move tree'],
    ['Build', 'Build your move tree'],
    ['Train', 'Train: Italian Game'],
    ['Keep it', 'Great job!'],
  ]);
  expect(screen.getByRole('link', { name: 'Sign up free' })).toHaveAttribute(
    'href',
    '/sign-up',
  );
});

it('suggests a tree for the rating the landing page asked for', () => {
  // Given a rating in the URL
  const memoryRouter = renderAt('/get-started?rating=over_1700');

  // When they press Next twice
  pressNext();
  pressNext();

  // Then they build a tree for that rating, and the URL holds their answers
  expect(screen.getByText(/^Sicilian Najdorf/)).toBeInTheDocument();
  expect(pathOf(memoryRouter)).toBe(
    '/get-started?rating=over_1700&level=over_1700&step=build&tree=najdorf',
  );
});

it('goes back a step and keeps the answers', () => {
  // Given a tree being trained
  const memoryRouter = renderAt(
    '/get-started?level=under_800&tree=london&step=train',
  );

  // When they go back
  fireEvent.click(screen.getByRole('link', { name: '← Back' }));

  // Then the same tree is being built
  expect(screen.getByText('London System')).toBeInTheDocument();
  expect(pathOf(memoryRouter)).toBe(
    '/get-started?level=under_800&tree=london&step=build',
  );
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
  ['Next', 'button', 'Build'],
  ['← Back', 'link', 'Welcome'],
])('moves focus to the new step after %s', (name, role, step) => {
  // Given a tree being picked, with focus on a control
  renderAt('/get-started?level=under_800&step=pick');
  const control = screen.getByRole(role, { name });
  control.focus();

  // When it is pressed
  fireEvent.click(control);

  // Then focus is on the new step
  expect(screen.getByRole('region', { name: step })).toHaveFocus();
});
