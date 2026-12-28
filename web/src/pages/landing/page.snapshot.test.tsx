import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { authSettled } from '../../tests-shared/authSettled';
import { setReducedMotion } from '../../tests-shared/setReducedMotion';
import { withQueryClient } from '../../tests-shared/withQueryClient';
import { Landing } from './page';

beforeEach(() => setReducedMotion(true));

describe('Landing', () => {
  it('matches snapshot for a signed-out visitor', async () => {
    const { container } = render(
      withQueryClient(
        <MemoryRouter>
          <Landing />
        </MemoryRouter>,
      ),
    );
    await authSettled();
    expect(container).toMatchSnapshot();
  });
});
