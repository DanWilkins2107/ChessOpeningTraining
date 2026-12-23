import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { TestDone } from './TestDone';

describe('TestDone', () => {
  it('matches snapshot', () => {
    const { container } = render(<TestDone />, { wrapper: MemoryRouter });
    expect(container).toMatchSnapshot();
  });
});
