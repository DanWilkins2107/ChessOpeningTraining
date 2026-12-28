import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { TestComplete } from './TestComplete';

describe('TestComplete', () => {
  it('matches snapshot', () => {
    const { container } = render(<TestComplete />, { wrapper: MemoryRouter });
    expect(container).toMatchSnapshot();
  });
});
