import { Link } from 'react-router-dom';
import {
  TRAIN_CHOOSE_ROUTE_PATH,
  TRAIN_SESSION_ROUTE_PATH,
} from '../../router.constants';

export function TrainActions() {
  return (
    <div className="train-actions">
      <Link to={TRAIN_SESSION_ROUTE_PATH} className="home-card-action">
        Train everything
      </Link>
      <Link to={TRAIN_CHOOSE_ROUTE_PATH} className="train-link">
        Choose what to train
      </Link>
    </div>
  );
}
