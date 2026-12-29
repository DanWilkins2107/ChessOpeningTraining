import { Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import { DAILY_TEST_LINES } from '../../../../shared/DailyTestCard/DailyTestCard.constants';
import { DAILY_TEST_ROUTE_PATH } from '../../../daily-test/router.constants';
import { TRAIN_ROUTE_PATH } from '../../../train/router.constants';
import { useDailyTest } from '../HomeCards/elements/DailyTest/elements/useDailyTest/useDailyTest';
import { HomeCardsPrefetch } from '../HomeCards/elements/HomeCardsPrefetch/HomeCardsPrefetch';
import { useTrainingProgress } from '../HomeCards/elements/MoveTreesTrainCard/elements/useTrainingProgress/useTrainingProgress';
import './StatusLine.css';

function useStatus() {
  const test = useDailyTest();
  const { movesTrainedToday: moves } = useTrainingProgress();
  if (test.status === 'not_started')
    return {
      text: "You've not started your daily test",
      to: DAILY_TEST_ROUTE_PATH,
      action: 'Start test',
    };
  if (test.status === 'in_progress')
    return {
      text: `You've done ${test.linesDone} of ${DAILY_TEST_LINES} lines in your daily test`,
      to: DAILY_TEST_ROUTE_PATH,
      action: 'Resume test',
    };
  if (moves === 0)
    return {
      text: "You've not trained any moves today",
      to: TRAIN_ROUTE_PATH,
      action: 'Start training',
    };
  return {
    text: `You've trained ${moves} ${moves === 1 ? 'move' : 'moves'} today`,
    to: TRAIN_ROUTE_PATH,
    action: 'Keep training',
  };
}

function Status() {
  const { text, to, action } = useStatus();
  return (
    <p className="status-line">
      <span>{text}</span>
      <Link to={to} className="status-line-action">
        {action}
      </Link>
    </p>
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
