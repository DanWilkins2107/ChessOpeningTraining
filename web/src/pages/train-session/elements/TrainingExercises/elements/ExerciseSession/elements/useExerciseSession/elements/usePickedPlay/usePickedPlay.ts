import { useState } from 'react';
import { pickExercise } from '../../../../../../../../../../elements/pickExercise/pickExercise';
import type { useExercises } from '../../../../../../../../../../elements/useExercises/useExercises';
import { startExercise } from './elements/startExercise/startExercise';

type Exercises = ReturnType<typeof useExercises>;
type PickingProgress = Omit<Parameters<typeof pickExercise>[1], 'exercises'>;

export function usePickedPlay(
  trees: Exercises['trees'],
  exercises: Exercises['exercises'],
) {
  const pickPlayAfter = (pickingProgress: PickingProgress) => {
    // There is always one to pick, as a session only opens with exercises.
    const nextPick = pickExercise(trees, { ...pickingProgress, exercises })!;
    return {
      pickingProgress: nextPick.session,
      play: startExercise(trees, nextPick.exercise),
    };
  };

  const [first] = useState(() => pickPlayAfter({ pool: [], history: [] }));
  const [pickingProgress, setPickingProgress] = useState<PickingProgress>(
    first.pickingProgress,
  );

  const pickNextPlay = () => {
    const nextPlay = pickPlayAfter(pickingProgress);
    setPickingProgress(nextPlay.pickingProgress);
    return nextPlay.play;
  };

  return { firstPlay: first.play, pickNextPlay };
}
