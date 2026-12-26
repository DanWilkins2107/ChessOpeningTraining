import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Training } from './page';

describe('Training', () => {
  it('matches snapshot', () => {
    const { container } = render(<Training />, { wrapper: MemoryRouter });
    expect(container).toMatchSnapshot();
  });
});
