import { TrainingCards } from '../../shared/TrainingCards/TrainingCards';
import './TrainingLoading.css';

export function TrainingLoading() {
  return (
    <div className="training-loading">
      <p role="status" className="training-loading-status">
        Loading training
      </p>
      <TrainingCards training={null} />
    </div>
  );
}
