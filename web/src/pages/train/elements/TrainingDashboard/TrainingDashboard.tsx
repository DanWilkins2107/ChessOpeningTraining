import { useSuspenseQueries } from '@tanstack/react-query';
import { dailyTestQuery } from '../../../../shared/dailyTestQuery/dailyTestQuery';
import { HomeCard } from '../../../../shared/HomeCard/HomeCard';
import { localDay } from '../../../../shared/localDay/localDay';
import { movesTodayText } from '../../../../shared/movesTodayText/movesTodayText';
import { useAuthenticatedUser } from '../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { TRAIN_CHOOSE_ROUTE_PATH } from '../../../train-choose/router.constants';
import { TRAIN_SESSION_ROUTE_PATH } from '../../../train-session/router.constants';
import { BarChart } from './elements/BarChart/BarChart';
import { DailyTestPanel } from './elements/DailyTestPanel/DailyTestPanel';
import { LearnedPanel } from './elements/LearnedPanel/LearnedPanel';
import { trainingHistoryQuery } from './elements/trainingHistoryQuery/trainingHistoryQuery';
import { TrainingStats } from './elements/TrainingStats/TrainingStats';
import './TrainingDashboard.css';

export function TrainingDashboard() {
  const userId = useAuthenticatedUser().id;
  const today = localDay(new Date());
  const [{ data: dailyTest }, { data: history }] = useSuspenseQueries({
    queries: [
      dailyTestQuery(userId, today),
      trainingHistoryQuery(userId, today),
    ],
  });
  const { moves_trained_by_day, daily_test_scores, accuracy, streak_days } =
    history;

  return (
    <>
      <DailyTestPanel test={dailyTest} />
      <HomeCard
        tone="accent"
        piece="knight"
        heading="Train"
        stats={[
          movesTodayText(moves_trained_by_day[moves_trained_by_day.length - 1]),
        ]}
        action={{ to: TRAIN_CHOOSE_ROUTE_PATH, label: 'Choose what to train' }}
        secondaryAction={{
          to: TRAIN_SESSION_ROUTE_PATH,
          label: 'Train everything',
        }}
      />
      <LearnedPanel />
      <div className="training-charts">
        <BarChart
          tone="accent"
          title="Moves trained"
          values={moves_trained_by_day}
        />
        <BarChart
          tone="ink"
          title="Daily test score"
          values={daily_test_scores}
          max={100}
          unit="%"
        />
      </div>
      <TrainingStats
        moves={moves_trained_by_day}
        accuracy={accuracy}
        streakDays={streak_days}
        scores={daily_test_scores}
      />
    </>
  );
}
