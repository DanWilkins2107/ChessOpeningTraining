import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { registerToday } from '../../tests-shared/registerToday';
import { TrainingCards } from './TrainingCards';

describe('TrainingCards', () => {
  registerToday(2026, 12, 25);

  it('matches snapshot', () => {
    const { container } = render(
      <TrainingCards
        training={{
          dailyTest: { status: 'not_started' },
          moves: [31, 54, 0, 22, 67, 45, 38],
          scores: [70, 80, null, 60, 90, 80, null],
          accuracy: 84,
          streakDays: 4,
        }}
      />,
      { wrapper: MemoryRouter },
    );
    expect(container).toMatchSnapshot();
  });
});
