import { useQuery } from '@tanstack/react-query';
import { dailyTestQuery } from '../../../../shared/dailyTestQuery/dailyTestQuery';
import { HomeCard } from '../../../../shared/HomeCard/HomeCard';
import { localDay } from '../../../../shared/localDay/localDay';
import { movesTodayText } from '../../../../shared/movesTodayText/movesTodayText';
import { useUser } from '../../../../shared/useUser/useUser';
import { TRAIN_CHOOSE_ROUTE_PATH } from '../../../train-choose/router.constants';
import { TRAIN_SESSION_ROUTE_PATH } from '../../../train-session/router.constants';
import { BarChart } from './elements/BarChart/BarChart';
import { DailyTestPanel } from './elements/DailyTestPanel/DailyTestPanel';
import { trainingHistoryQuery } from './elements/trainingHistoryQuery/trainingHistoryQuery';
import { TrainingStats } from './elements/TrainingStats/TrainingStats';
import type { TrainingHistory } from './shared/TrainingHistory/TrainingHistory';
import './TrainingDashboard.css';

export function TrainingDashboard() {
  // Nothing here suspends: a fallback would replace the Train links on load,
  // dropping keyboard focus from them.
  const userId = useUser()?.id;
  const today = localDay(new Date());
  const enabled = userId !== undefined;
  const dailyTestLoad = useQuery({
    ...dailyTestQuery(String(userId), today),
    enabled,
  });
  const historyLoad = useQuery({
    ...trainingHistoryQuery(String(userId), today),
    enabled,
  });

  // Not throwOnError: it stops a failed load being retried on the next visit.
  if (dailyTestLoad.isLoadingError) throw dailyTestLoad.error;
  if (historyLoad.isLoadingError) throw historyLoad.error;

  const loaded =
    dailyTestLoad.data !== undefined && historyLoad.data !== undefined;
  const dailyTest = loaded ? dailyTestLoad.data : null;
  const history: TrainingHistory | null = loaded
    ? {
        moves: historyLoad.data.moves_trained_by_day,
        scores: historyLoad.data.daily_test_scores,
        accuracy: historyLoad.data.accuracy,
        streakDays: historyLoad.data.streak_days,
      }
    : null;

  return (
    <div
      className={
        loaded ? 'training-dashboard' : 'training-dashboard training-loading'
      }
    >
      {!loaded && (
        <p role="status" className="training-loading-status">
          Loading training
        </p>
      )}
      <DailyTestPanel test={dailyTest} />
      <HomeCard
        tone="accent"
        piece="knight"
        heading="Train"
        stats={[
          history && movesTodayText(history.moves[history.moves.length - 1]),
        ]}
        action={{ to: TRAIN_CHOOSE_ROUTE_PATH, label: 'Choose what to train' }}
        secondaryAction={{
          to: TRAIN_SESSION_ROUTE_PATH,
          label: 'Train everything',
        }}
      />
      <div className="training-charts">
        <BarChart
          tone="accent"
          title="Moves trained"
          values={history && history.moves}
        />
        <BarChart
          tone="ink"
          title="Daily test score"
          values={history && history.scores}
          max={100}
          unit="%"
        />
      </div>
      <TrainingStats history={history} />
    </div>
  );
}
