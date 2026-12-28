import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainingStats } from './TrainingStats';

describe('TrainingStats', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <TrainingStats
        training={{
          moves: [31, 54],
          accuracy: 84,
          streakDays: 2,
          scores: [70, 80],
        }}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
