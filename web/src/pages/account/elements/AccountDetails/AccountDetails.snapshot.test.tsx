import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { authUserQuery } from '../../../../elements/authUserQuery/authUserQuery';
import { createQueryClient } from '../../../../elements/createQueryClient/createQueryClient';
import { buildUser } from '../../../../tests-shared/buildUser';
import { AccountDetails } from './AccountDetails';

describe('AccountDetails', () => {
  it('matches snapshot', () => {
    const client = createQueryClient();
    client.setQueryData(
      authUserQuery.queryKey,
      buildUser({ email: 'someone@example.com' }),
    );
    const { container } = render(
      <QueryClientProvider client={client}>
        <MemoryRouter>
          <AccountDetails />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    expect(container).toMatchSnapshot();
  });
});
