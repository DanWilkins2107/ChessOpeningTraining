import type { DailyTestState } from '../../../../shared/DailyTestState/DailyTestState';
import { HomeCard } from '../../../../shared/HomeCard/HomeCard';
import { movesTodayText } from '../../../../shared/movesTodayText/movesTodayText';
import { TRAIN_CHOOSE_ROUTE_PATH } from '../../../train-choose/router.constants';
import { TRAIN_SESSION_ROUTE_PATH } from '../../../train-session/router.constants';
import { BarChart } from './elements/BarChart/BarChart';
import { DailyTestPanel } from './elements/DailyTestPanel/DailyTestPanel';
import { TrainingStats } from './elements/TrainingStats/TrainingStats';
import './TrainingCards.css';

type TrainingCardsProps = {
  // null: still loading, so skeletons stand in for the values.
  training: {
    dailyTest: DailyTestState;
    moves: number[];
    scores: (number | null)[];
    accuracy: number | null;
    streakDays: number;
  } | null;
};

export function TrainingCards({ training }: TrainingCardsProps) {
  return (
    <>
      <DailyTestPanel test={training && training.dailyTest} />
      <HomeCard
        tone="accent"
        piece="knight"
        heading="Train"
        stats={[
          training && movesTodayText(training.moves[training.moves.length - 1]),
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
          values={training && training.moves}
        />
        <BarChart
          tone="ink"
          title="Daily test score"
          values={training && training.scores}
          max={100}
          unit="%"
        />
      </div>
      <TrainingStats training={training} />
    </>
  );
}
