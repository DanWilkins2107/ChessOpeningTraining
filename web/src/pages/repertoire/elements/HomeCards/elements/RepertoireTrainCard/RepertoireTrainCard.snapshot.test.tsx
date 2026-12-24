import type { User } from '@supabase/supabase-js';
import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { authUserQuery } from '../../../../../../shared/authUserQuery/authUserQuery';
import { createQueryClient } from '../../../../../../elements/createQueryClient/createQueryClient';
import { TRAINING_PROGRESS_QUERY_KEY } from '../../shared/trainingProgressQuery/trainingProgressQuery.constants';
import { RepertoireTrainCard } from './RepertoireTrainCard';

afterEach(() => {
  vi.useRealTimers();
});

describe('RepertoireTrainCard', () => {
  it('matches snapshot', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 19, 12));
    const client = createQueryClient();
    // as-reason: the card reads only the user's id, and a full supabase User
    // has a dozen required fields that would mean nothing here.
    client.setQueryData(authUserQuery.queryKey, { id: 'user' } as User);
    client.setQueryData([TRAINING_PROGRESS_QUERY_KEY, 'user', '2026-12-19'], {
      day: '2026-12-19',
      moves_trained: 12,
    });
    const { container } = render(
      <QueryClientProvider client={client}>
        <MemoryRouter>
          <RepertoireTrainCard />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
