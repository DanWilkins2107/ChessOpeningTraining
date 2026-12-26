import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { TrainChooseLoadError } from './elements/TrainChooseLoadError/TrainChooseLoadError';
import { TrainChooseLoading } from './elements/TrainChooseLoading/TrainChooseLoading';
import { TreeChooser } from './elements/TreeChooser/TreeChooser';
import './page.css';

export function TrainChoose() {
  return (
    <div className="train-choose">
      <LoadBoundary
        Loading={TrainChooseLoading}
        LoadError={TrainChooseLoadError}
      >
        <TreeChooser />
      </LoadBoundary>
    </div>
  );
}
