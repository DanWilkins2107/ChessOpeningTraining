import { screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { pathOf, renderSettledAt } from '../../tests-shared/renderAt';
import { registerTestUser } from '../../tests-shared/testUser';
import { RATING_LEVELS } from './router.constants';

const { signIn } = registerTestUser();

it.each(RATING_LEVELS)(
  'sends a signed-in user from $path to their move trees page',
  async ({ path }) => {
    // Given a signed-in user
    await signIn();

    // When they open that level's link
    const memoryRouter = await renderSettledAt(path);

    // Then they are on their move trees page
    expect(pathOf(memoryRouter)).toBe('/move-trees');
    expect(
      screen.getByRole('heading', { name: 'Move trees' }),
    ).toBeInTheDocument();
  },
);
