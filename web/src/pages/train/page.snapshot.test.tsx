import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Training } from './page';

describe('Training', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 25, 12));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('matches snapshot', () => {
    const { container } = render(<Training />, { wrapper: MemoryRouter });
    expect(container).toMatchSnapshot();
  });
});
