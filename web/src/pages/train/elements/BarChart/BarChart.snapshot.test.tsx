import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BarChart } from './BarChart';

describe('BarChart', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 25, 12));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('matches snapshot', () => {
    const { container } = render(
      <BarChart tone="accent" title="Moves trained" values={[31, null, 54]} />,
    );
    expect(container).toMatchSnapshot();
  });
});
