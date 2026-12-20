import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AccountRow } from './AccountRow';

describe('AccountRow', () => {
  it('matches snapshot as a link', () => {
    const { container } = render(
      <MemoryRouter>
        <AccountRow to="/somewhere" danger>
          Delete account
        </AccountRow>
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot as a button', () => {
    const { container } = render(
      <AccountRow onClick={() => undefined}>Sign out</AccountRow>,
    );
    expect(container).toMatchSnapshot();
  });
});
