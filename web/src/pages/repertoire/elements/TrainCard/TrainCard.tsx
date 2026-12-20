import { Link } from 'react-router-dom';
import knight from '../../../../shared/pieces/bN.svg';
import { TRAIN_ROUTE_PATH } from './TrainCard.constants';
import './TrainCard.css';

type TrainCardProps = {
  daysSinceLastTrained: number | null;
  movesTrainedToday: number;
};

// One line: today's move count if trained today, else when they last trained.
function progressText(days: number | null, movesToday: number) {
  if (days === null) return 'Not trained yet';
  if (days === 0)
    return `${movesToday} ${movesToday === 1 ? 'move' : 'moves'} trained today`;
  if (days === 1) return 'Last trained yesterday';
  return `Last trained ${days} days ago`;
}

export function TrainCard({
  daysSinceLastTrained,
  movesTrainedToday,
}: TrainCardProps) {
  return (
    <section className="train-card">
      <img src={knight} alt="" className="train-card-piece" />
      <h2 className="train-card-heading">Train</h2>
      <p className="train-card-stat">
        {progressText(daysSinceLastTrained, movesTrainedToday)}
      </p>
      <Link to={TRAIN_ROUTE_PATH} className="train-card-action">
        Start training
      </Link>
    </section>
  );
}
