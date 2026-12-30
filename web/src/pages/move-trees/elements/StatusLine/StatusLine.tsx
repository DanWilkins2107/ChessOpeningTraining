import { Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import { DAILY_TEST_LINES } from '../../../../shared/DailyTestCard/DailyTestCard.constants';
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
    };
  if (test.status === 'in_progress')
    return {
      text: `You've done ${test.linesDone} of ${DAILY_TEST_LINES} lines in your daily test`,
    };
  if (moves === 0)
    return {
      text: "You've not trained any moves today",
    };
  return {
    text: `You've trained ${moves} ${moves === 1 ? 'move' : 'moves'} today`,
  };
}

function Status() {
  const { text } = useStatus();
  return (
    <Link
      to={TRAIN_ROUTE_PATH}
      className="move-trees-card status-line"
      aria-label={text + '. Go to Training'}
    >
      <span className="folder-tile">
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4" />
        </svg>
      </span>
      <span>{text}</span>
      <svg className="folder-chevron" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m9 6 6 6-6 6" />
      </svg>
    </Link>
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
