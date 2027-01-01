import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AccountFeedback } from './AccountFeedback';

describe('AccountFeedback', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MemoryRouter>
        <AccountFeedback />
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });
});
