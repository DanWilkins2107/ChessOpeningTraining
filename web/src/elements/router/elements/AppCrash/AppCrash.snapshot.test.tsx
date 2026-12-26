import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppCrash } from './AppCrash';

describe('AppCrash', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MemoryRouter>
        <AppCrash />
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });
});
