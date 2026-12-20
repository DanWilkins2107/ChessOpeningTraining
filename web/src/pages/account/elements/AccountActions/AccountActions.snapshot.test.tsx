import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AccountActions } from './AccountActions';

describe('AccountActions', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MemoryRouter>
        <AccountActions />
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });
});
