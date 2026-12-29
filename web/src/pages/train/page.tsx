import { ErrorBoundary } from 'react-error-boundary';
import { TrainingDashboard } from './elements/TrainingDashboard/TrainingDashboard';
import { TrainingLoadError } from './elements/TrainingLoadError/TrainingLoadError';
import './page.css';

export function Training() {
  return (
    <div className="training">
      <h1 className="training-heading">Training</h1>
      <ErrorBoundary fallback={<TrainingLoadError />}>
        <TrainingDashboard />
      </ErrorBoundary>
    </div>
  );
}
