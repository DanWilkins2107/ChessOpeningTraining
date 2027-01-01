import { useState } from 'react';
import type { ExercisePlay } from '../../../../../../../../shared/ExercisePlay/ExercisePlay';
import type { TrainedMove } from '../../../../../../../../shared/TrainedMove/TrainedMove';
import type { SavedProgress } from '../../../../shared/SavedProgress/SavedProgress';
import { recordAnswer } from './elements/recordAnswer/recordAnswer';

export function useSaveAnswer(
  savedProgress: SavedProgress,
  onProgress: (progress: SavedProgress) => void,
) {
  const [progress, setProgress] = useState(savedProgress);
  return (playAfterAnswer: ExercisePlay, scored: TrainedMove[]) => {
    const progressAfterAnswer = recordAnswer(progress, playAfterAnswer, scored);
    setProgress(progressAfterAnswer);
    onProgress(progressAfterAnswer);
  };
}
