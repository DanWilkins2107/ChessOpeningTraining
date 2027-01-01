import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AccountRow } from './AccountRow';

describe('AccountRow', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <AccountRow>
        <button type="button">Sign out</button>
      </AccountRow>,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot when dangerous', () => {
    const { container } = render(
      <AccountRow danger>
        <a href="/somewhere">Delete account</a>
      </AccountRow>,
    );
    expect(container).toMatchSnapshot();
  });
});
