import type { User } from '@supabase/supabase-js';
import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { authUserQuery } from '../../../../elements/authUserQuery/authUserQuery';
import { createQueryClient } from '../../../../elements/createQueryClient/createQueryClient';
import { localDay } from '../localDay/localDay';
import { DAILY_TEST_QUERY_KEY } from '../useDailyTest/useDailyTest.constants';
import { DailyTest } from './DailyTest';

describe('DailyTest', () => {
  it('matches snapshot', () => {
    const client = createQueryClient();
    // as-reason: the card reads only the user's id, and a full supabase User
    // has a dozen required fields that would mean nothing here.
    client.setQueryData(authUserQuery.queryKey, { id: 'user' } as User);
    client.setQueryData([DAILY_TEST_QUERY_KEY, 'user', localDay(new Date())], {
      status: 'in-progress',
      linesDone: 3,
    });
    const { container } = render(
      <QueryClientProvider client={client}>
        <MemoryRouter>
          <DailyTest />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
