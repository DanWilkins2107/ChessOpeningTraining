import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { setReducedMotion } from '../../../../tests-shared/setReducedMotion';
import { TopSection } from './TopSection';

beforeEach(() => setReducedMotion(true));

describe('TopSection', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MemoryRouter>
        <TopSection />
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });
});
