import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PlayProgress } from './PlayProgress';

describe('PlayProgress', () => {
  it('matches snapshot with a count', () => {
    const { container } = render(
      <PlayProgress
        tone="ink"
        heading="Daily test"
        count="Line 2 of 3"
        label="Lines done"
        done={1}
        total={3}
      />,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot without a count', () => {
    const { container } = render(
      <PlayProgress
        tone="accent"
        heading="Training"
        label="Moves done"
        done={1}
        total={3}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
