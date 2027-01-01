import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { localDay } from '../../../../../../../../shared/localDay/localDay';
import { homeStatusClient } from '../../../../../../tests-shared/homeStatusClient';
import { MovesTrainedCard } from './MovesTrainedCard';

describe('MovesTrainedCard', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <QueryClientProvider
        client={homeStatusClient(
          { status: 'done', score: 80 },
          { day: localDay(new Date()), moves_trained: 12 },
        )}
      >
        <MemoryRouter>
          <MovesTrainedCard />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
