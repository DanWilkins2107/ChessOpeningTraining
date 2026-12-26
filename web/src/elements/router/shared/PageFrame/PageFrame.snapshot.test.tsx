import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { PageFrame } from './PageFrame';

describe('PageFrame', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MemoryRouter>
        <PageFrame nav={<nav>Links</nav>}>Page</PageFrame>
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });
});
