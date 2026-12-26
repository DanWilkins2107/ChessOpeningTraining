import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { SignInForm } from './SignInForm';

describe('SignInForm', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MemoryRouter>
        <SignInForm notice="Signed out" />
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });
});
