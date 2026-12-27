import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { TrainingDashboard } from './elements/TrainingDashboard/TrainingDashboard';
import { TrainingLoadError } from './elements/TrainingLoadError/TrainingLoadError';
import { TrainingLoading } from './elements/TrainingLoading/TrainingLoading';
import './page.css';

export function Training() {
  return (
    <div className="training">
      <h1 className="training-heading">Training</h1>
      <LoadBoundary Loading={TrainingLoading} LoadError={TrainingLoadError}>
        <TrainingDashboard />
      </LoadBoundary>
    </div>
  );
}
