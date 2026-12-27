import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Done } from './Done';

describe('Done', () => {
  it('matches snapshot', () => {
    const { container } = render(<Done />, { wrapper: MemoryRouter });
    expect(container).toMatchSnapshot();
  });
});
