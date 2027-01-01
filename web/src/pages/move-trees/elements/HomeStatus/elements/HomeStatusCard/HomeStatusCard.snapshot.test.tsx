import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { homeStatusClient } from '../../../../tests-shared/homeStatusClient';
import { HomeStatusCard } from './HomeStatusCard';

describe('HomeStatusCard', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <QueryClientProvider
        client={homeStatusClient({ status: 'in_progress', linesDone: 3 })}
      >
        <MemoryRouter>
          <HomeStatusCard />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
