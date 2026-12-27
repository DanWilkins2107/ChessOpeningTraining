import { fireEvent, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { pathOf, renderAt } from '../../tests-shared/renderAt';

const pressNext = () =>
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));

const pickTree = (name: RegExp) =>
  fireEvent.click(screen.getByRole('button', { name }));

const heading = () => screen.getByRole('heading', { level: 1 }).textContent;

const currentStep = () =>
  screen
    .getAllByRole('listitem')
    .find((item) => item.getAttribute('aria-current') === 'step')?.textContent;

it('goes from the welcome to signing up', () => {
  // Given the start of onboarding
  renderAt('/get-started');
  const seen = [[currentStep(), heading()]];

  // When they pick a tree, and press Next on every other step
  for (const goOn of [
    pressNext,
    () => pickTree(/Italian Game/),
    pressNext,
    pressNext,
  ]) {
    goOn();
    seen.push([currentStep(), heading()]);
  }

  // Then each step showed in turn, ending in a link to sign up
  expect(seen).toEqual([
    ['Welcome', 'Let’s create your first move tree'],
    ['Pick', 'Pick your first move tree'],
    ['Build', 'Build: Introduction to the Italian Game'],
    ['Train', 'Train: Introduction to the Italian Game'],
    ['Keep it', 'Great job!'],
  ]);
  expect(screen.getByRole('link', { name: 'Sign up free' })).toHaveAttribute(
    'href',
    '/sign-up',
  );
});

it('offers trees for the rating the landing page asked for', () => {
  // Given a rating in the URL
  const memoryRouter = renderAt('/get-started?rating=over_1700');

  // When they press Next and pick a tree only that rating gets
  pressNext();
  pickTree(/Winning with rook and pawn v rook/);

  // Then they build a tree for that rating, and the URL holds their answers
  expect(heading()).toBe('Build: Winning with rook and pawn v rook');
  expect(pathOf(memoryRouter)).toBe(
    '/get-started?rating=over_1700&level=over_1700&step=build&tree=lucena',
  );
});

it('goes back a step and keeps the answers', () => {
  // Given a tree being trained
  const memoryRouter = renderAt(
    '/get-started?level=under_800&tree=caro_kann&step=train',
  );

  // When they go back
  fireEvent.click(screen.getByRole('link', { name: '← Back' }));

  // Then the same tree is being built
  expect(heading()).toBe('Build: Introduction to the Caro-Kann');
  expect(pathOf(memoryRouter)).toBe(
    '/get-started?level=under_800&tree=caro_kann&step=build',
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
  ['Next', 'button', 'Train'],
  ['← Back', 'link', 'Pick'],
])('moves focus to the new step after %s', (name, role, step) => {
  // Given a tree being built, with focus on a control
  renderAt('/get-started?level=under_800&tree=caro_kann&step=build');
  const control = screen.getByRole(role, { name });
  control.focus();

  // When it is pressed
  fireEvent.click(control);

  // Then focus is on the new step
  expect(screen.getByRole('region', { name: step })).toHaveFocus();
});
