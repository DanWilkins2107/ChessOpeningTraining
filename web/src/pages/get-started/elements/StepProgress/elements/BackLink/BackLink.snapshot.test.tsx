import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { BackLink } from './BackLink';

describe('BackLink', () => {
  it('matches snapshot', () => {
    const { container } = render(<BackLink to="pick" />, {
      wrapper: MemoryRouter,
    });
    expect(container).toMatchSnapshot();
  });
});
