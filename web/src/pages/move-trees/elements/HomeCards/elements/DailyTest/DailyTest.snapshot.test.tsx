import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { authUserQuery } from '../../../../../../shared/authUserQuery/authUserQuery';
import { buildUser } from '../../../../../../tests-shared/buildUser';
import { createQueryClient } from '../../../../../../elements/createQueryClient/createQueryClient';
import { localDay } from '../../../../../../shared/localDay/localDay';
import { DAILY_TEST_QUERY_KEY } from '../../../../../../shared/dailyTestQuery/dailyTestQuery.constants';
import { DailyTest } from './DailyTest';

describe('DailyTest', () => {
  it('matches snapshot', () => {
    const client = createQueryClient();
    client.setQueryData(authUserQuery.queryKey, buildUser());
    client.setQueryData([DAILY_TEST_QUERY_KEY, 'user', localDay(new Date())], {
      status: 'in_progress',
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
