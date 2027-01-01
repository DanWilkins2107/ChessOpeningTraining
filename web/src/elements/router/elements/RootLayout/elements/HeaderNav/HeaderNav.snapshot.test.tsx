import { render } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { authSettled } from '../../../../../../tests-shared/authSettled';
import { withLoadedSettings } from '../../../../../../tests-shared/withLoadedSettings';
import { withQueryClient } from '../../../../../../tests-shared/withQueryClient';
import { HeaderNav } from './HeaderNav';
import {
  LANDING_ROUTE_HANDLE,
  PROTECTED_ROUTE_HANDLE,
} from '../../../../shared/routes/routes.constants';

function renderNav(handle?: object, withClient = withQueryClient) {
  const router = createMemoryRouter([
    { path: '/', element: <HeaderNav />, handle },
  ]);
  return render(withClient(<RouterProvider router={router} />)).container;
}

describe('HeaderNav', () => {
  it('matches snapshot on a protected page', () => {
    expect(renderNav(PROTECTED_ROUTE_HANDLE)).toMatchSnapshot();
  });

  it('matches snapshot on the landing page when signed out', async () => {
    const container = renderNav(LANDING_ROUTE_HANDLE);
    await authSettled();
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot on the landing page while the user is loading', () => {
    expect(renderNav(LANDING_ROUTE_HANDLE)).toMatchSnapshot();
  });

  it('matches snapshot on the landing page when signed in', () => {
    expect(
      renderNav(LANDING_ROUTE_HANDLE, withLoadedSettings),
    ).toMatchSnapshot();
  });

  it('matches snapshot on a public page', () => {
    expect(renderNav()).toMatchSnapshot();
  });
});
