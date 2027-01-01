import { BoardSettingsBoundary } from '../../shared/BoardSettingsBoundary/BoardSettingsBoundary';
import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { TrainingExercises } from './elements/TrainingExercises/TrainingExercises';
import { TrainSessionLoadError } from './elements/TrainSessionLoadError/TrainSessionLoadError';
import { useStartSessionLoads } from './elements/useStartSessionLoads/useStartSessionLoads';
import { TrainSessionLoading } from './shared/TrainSessionLoading/TrainSessionLoading';

export function TrainSession() {
  // Outside the boundaries, which hold nothing while they load.
  useStartSessionLoads();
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
