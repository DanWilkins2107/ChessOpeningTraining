import { HomeCard } from '../../../../shared/HomeCard/HomeCard';
import { movesTodayText } from '../../../../shared/movesTodayText/movesTodayText';
import { TRAIN_CHOOSE_ROUTE_PATH } from '../../../train-choose/router.constants';
import { TRAIN_SESSION_ROUTE_PATH } from '../../../train-session/router.constants';
import { BarChart } from './elements/BarChart/BarChart';
import { DailyTestPanel } from './elements/DailyTestPanel/DailyTestPanel';
import { TrainingStats } from './elements/TrainingStats/TrainingStats';
import { useTraining } from './elements/useTraining/useTraining';
import './TrainingDashboard.css';

export function TrainingDashboard() {
  const { dailyTest, history } = useTraining();

  return (
    <div
      className={
        history ? 'training-dashboard' : 'training-dashboard training-loading'
      }
    >
      {!history && (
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
          axisMax={100}
          unit="%"
        />
      </div>
      <TrainingStats history={history} />
    </div>
  );
}
