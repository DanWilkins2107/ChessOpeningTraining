import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Feedback } from './page';

describe('Feedback', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MemoryRouter>
        <Feedback />
      </MemoryRouter>,
    );
    expect(container).toMatchSnapshot();
  });
});
