import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AccountLinkRow } from './AccountLinkRow';

describe('AccountLinkRow', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MemoryRouter>
        <AccountLinkRow
          to="/account/email"
          label="Email"
          action="Change email"
          value="someone@example.com"
        />
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });
});
