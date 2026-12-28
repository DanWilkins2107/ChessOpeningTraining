import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BarChart } from './BarChart';
import { registerToday } from '../../../../tests-shared/registerToday';

describe('BarChart', () => {
  registerToday(2026, 12, 25);

  it('matches snapshot', () => {
    const { container } = render(
      <BarChart tone="accent" title="Moves trained" values={[31, null, 54]} />,
    );
    expect(container).toMatchSnapshot();
  });
});
