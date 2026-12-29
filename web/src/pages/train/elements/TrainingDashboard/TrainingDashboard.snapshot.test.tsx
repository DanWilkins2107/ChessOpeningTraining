import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { createQueryClient } from '../../../../elements/createQueryClient/createQueryClient';
import { authUserQuery } from '../../../../shared/authUserQuery/authUserQuery';
import { dailyTestQuery } from '../../../../shared/dailyTestQuery/dailyTestQuery';
import { buildUser } from '../../../../tests-shared/buildUser';
import { queryWrapper } from '../../../../tests-shared/queryWrapper';
import { registerToday } from '../../tests-shared/registerToday';
import { trainingHistoryQuery } from './elements/useTraining/elements/trainingHistoryQuery/trainingHistoryQuery';
import { TrainingDashboard } from './TrainingDashboard';

describe('TrainingDashboard', () => {
  registerToday(2026, 12, 25);

  it('matches snapshot', () => {
    const client = createQueryClient();
    const user = buildUser();
    client.setQueryData(authUserQuery.queryKey, user);
    const dailyTest = { status: 'in_progress', linesDone: 4 } as const;
    client.setQueryData(
      dailyTestQuery(user.id, '2026-12-25').queryKey,
      dailyTest,
    );
    client.setQueryData(trainingHistoryQuery(user.id, '2026-12-25').queryKey, {
      moves_trained_by_day: [31, 54, 0, 22, 67, 45, 38],
      daily_test_scores: [70, 80, null, 60, 90, 80, null],
      accuracy: 84,
      streak_days: 4,
    });
    const { container } = render(
      <MemoryRouter>
        <TrainingDashboard />
      </MemoryRouter>,
      { wrapper: queryWrapper(client) },
    );
    expect(container).toMatchSnapshot();
  });
});
