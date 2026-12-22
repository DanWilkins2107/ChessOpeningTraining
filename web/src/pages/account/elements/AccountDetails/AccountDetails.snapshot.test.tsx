import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AccountDetails } from './AccountDetails';

describe('AccountDetails', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MemoryRouter>
        <AccountDetails email="someone@example.com" />
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });
});
