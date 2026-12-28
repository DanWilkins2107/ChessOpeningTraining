import { BoardSettingsBoundary } from '../../shared/BoardSettingsBoundary/BoardSettingsBoundary';
import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { TrainingExercises } from './elements/TrainingExercises/TrainingExercises';
import { TrainSessionLoadError } from './elements/TrainSessionLoadError/TrainSessionLoadError';
import { TrainSessionLoading } from './shared/TrainSessionLoading/TrainSessionLoading';

export function TrainSession() {
  return (
    <BoardSettingsBoundary Loading={TrainSessionLoading}>
      <LoadBoundary
        Loading={TrainSessionLoading}
        LoadError={TrainSessionLoadError}
      >
        <TrainingExercises />
      </LoadBoundary>
    </BoardSettingsBoundary>
  );
}
