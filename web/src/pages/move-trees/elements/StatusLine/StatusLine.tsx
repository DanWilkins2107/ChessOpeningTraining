import { Suspense } from 'react';
import { HomeCard } from '../../../../shared/HomeCard/HomeCard';
import { ErrorBoundary } from 'react-error-boundary';
import { DAILY_TEST_LINES } from '../../../../shared/DailyTestCard/DailyTestCard.constants';
import { TRAIN_ROUTE_PATH } from '../../../train/router.constants';
import { useDailyTest } from '../HomeCards/elements/DailyTest/elements/useDailyTest/useDailyTest';
import { HomeCardsPrefetch } from '../HomeCards/elements/HomeCardsPrefetch/HomeCardsPrefetch';
import { useTrainingProgress } from '../HomeCards/elements/MoveTreesTrainCard/elements/useTrainingProgress/useTrainingProgress';
import './StatusLine.css';

function Status() {
  const test = useDailyTest();
  const { movesTrainedToday: moves } = useTrainingProgress();
  const testing = test.status === 'not_started' || test.status === 'in_progress';
  const text =
    test.status === 'not_started'
      ? "You've not started your daily test"
      : test.status === 'in_progress'
        ? `You've done ${test.linesDone} of ${DAILY_TEST_LINES} lines in your daily test`
        : moves === 0
          ? "You've not trained any moves today"
          : `You've trained ${moves} ${moves === 1 ? 'move' : 'moves'} today`;

  return (
    <div className="status-line">
      <HomeCard
        tone={testing ? 'ink' : 'accent'}
        piece={testing ? 'rook' : 'knight'}
        heading={text}
        stats={[]}
        action={{ to: TRAIN_ROUTE_PATH, label: 'Go to Training' }}
      />
    </div>
  );
}
export function StatusLine() {
  return (
    <ErrorBoundary fallback={null}>
      <Suspense fallback={<p className="status-line">&nbsp;</p>}>
        <HomeCardsPrefetch>
          <Status />
        </HomeCardsPrefetch>
      </Suspense>
    </ErrorBoundary>
  );
}
