import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { homeStatusClient } from '../../../../tests-shared/homeStatusClient';
import { HomeStatusPrefetch } from './HomeStatusPrefetch';

describe('HomeStatusPrefetch', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <QueryClientProvider client={homeStatusClient({ status: 'not_started' })}>
        <MemoryRouter>
          <HomeStatusPrefetch>Status</HomeStatusPrefetch>
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
