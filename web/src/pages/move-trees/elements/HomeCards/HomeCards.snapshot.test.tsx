import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { authUserQuery } from '../../../../shared/authUserQuery/authUserQuery';
import { buildUser } from '../../../../tests-shared/buildUser';
import { createQueryClient } from '../../../../elements/createQueryClient/createQueryClient';
import { dailyTestQuery } from '../../../../shared/dailyTestQuery/dailyTestQuery';
import { localDay } from '../../../../shared/localDay/localDay';
import { trainingProgressQuery } from './shared/trainingProgressQuery/trainingProgressQuery';
import { HomeCards } from './HomeCards';

describe('HomeCards', () => {
  it('matches snapshot', () => {
    const client = createQueryClient();
    const user = buildUser();
    const today = localDay(new Date());
    client.setQueryData(authUserQuery.queryKey, user);
    const lastTrainingDay = { day: today, moves_trained: 12 };
    const dailyTest = { status: 'in_progress', linesDone: 3 } as const;
    client.setQueryData(
      trainingProgressQuery(user.id, today).queryKey,
      lastTrainingDay,
    );
    client.setQueryData(dailyTestQuery(user.id, today).queryKey, dailyTest);
    const { container } = render(
      <QueryClientProvider client={client}>
        <MemoryRouter>
          <HomeCards />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
