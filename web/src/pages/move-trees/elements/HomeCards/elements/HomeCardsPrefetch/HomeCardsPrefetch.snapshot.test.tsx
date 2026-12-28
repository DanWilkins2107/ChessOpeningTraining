import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { authUserQuery } from '../../../../../../shared/authUserQuery/authUserQuery';
import { buildUser } from '../../../../../../tests-shared/buildUser';
import { createQueryClient } from '../../../../../../elements/createQueryClient/createQueryClient';
import { dailyTestQuery } from '../../../../../../shared/dailyTestQuery/dailyTestQuery';
import { localDay } from '../../../../../../shared/localDay/localDay';
import { trainingProgressQuery } from '../../shared/trainingProgressQuery/trainingProgressQuery';
import { HomeCardsPrefetch } from './HomeCardsPrefetch';

describe('HomeCardsPrefetch', () => {
  it('matches snapshot', () => {
    const client = createQueryClient();
    const user = buildUser();
    const today = localDay(new Date());
    client.setQueryData(authUserQuery.queryKey, user);
    client.setQueryData(trainingProgressQuery(user.id, today).queryKey, null);
    client.setQueryData(dailyTestQuery(user.id, today).queryKey, {
      status: 'not_started',
    });
    const { container } = render(
      <QueryClientProvider client={client}>
        <HomeCardsPrefetch>Cards</HomeCardsPrefetch>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
