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
  const card = new URLSearchParams(location.search).get('card') || 'compact';
  return (
    <Link to={TRAIN_ROUTE_PATH} className="status-line" data-card={card}>
      {card === 'compact' && <strong>Training</strong>}
      <span>{text}</span>
      {card !== 'compact' && <strong>Go to Training</strong>}
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M3 12h17m-7-7 7 7-7 7" />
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
