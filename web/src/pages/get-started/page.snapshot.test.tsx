import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { GetStarted } from './page';

describe('GetStarted', () => {
  it('matches snapshot', () => {
    const { container } = render(<GetStarted />, { wrapper: MemoryRouter });
    expect(container).toMatchSnapshot();
  });
});
