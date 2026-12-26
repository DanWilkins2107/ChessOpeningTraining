import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { PageCardLink } from './PageCardLink';

describe('PageCardLink', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MemoryRouter>
        <PageCardLink to="/account">Back to account</PageCardLink>
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });
});
