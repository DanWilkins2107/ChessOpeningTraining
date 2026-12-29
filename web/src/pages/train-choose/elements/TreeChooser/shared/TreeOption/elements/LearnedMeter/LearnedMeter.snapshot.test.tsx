import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LearnedMeter } from './LearnedMeter';

describe('LearnedMeter', () => {
  it('matches snapshot', () => {
    const { container } = render(<LearnedMeter percent={46} />);
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot with no moves', () => {
    const { container } = render(<LearnedMeter percent={null} />);
    expect(container).toMatchSnapshot();
  });
});
