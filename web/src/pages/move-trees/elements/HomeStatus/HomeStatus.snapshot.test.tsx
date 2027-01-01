import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { homeStatusClient } from '../../tests-shared/homeStatusClient';
import { HomeStatus } from './HomeStatus';

describe('HomeStatus', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <QueryClientProvider client={homeStatusClient({ status: 'not_started' })}>
        <MemoryRouter>
          <HomeStatus />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
