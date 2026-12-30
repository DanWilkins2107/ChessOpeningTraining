import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { SignOutButton } from './SignOutButton';

describe('SignOutButton', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MemoryRouter>
        <SignOutButton />
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });
});
