import { useState } from 'react';
import { pickExercise } from '../../../../../../../../../../elements/pickExercise/pickExercise';
import type { useExercises } from '../../../../../../../../../../elements/useExercises/useExercises';
import { startExercise } from './elements/startExercise/startExercise';

type Exercises = ReturnType<typeof useExercises>;
type Picked = Omit<Parameters<typeof pickExercise>[1], 'exercises'>;

export function usePickedPlay(
  trees: Exercises['trees'],
  exercises: Exercises['exercises'],
) {
  const pickAfter = (picked: Picked) => {
    // There is always one to pick, as a session only opens with exercises.
    const next = pickExercise(trees, { ...picked, exercises })!;
    return { picked: next.session, play: startExercise(trees, next.exercise) };
  };

  const [first] = useState(() => pickAfter({ pool: [], history: [] }));
  const [picked, setPicked] = useState<Picked>(first.picked);

  const pickNextPlay = () => {
    const next = pickAfter(picked);
    setPicked(next.picked);
    return next.play;
  };

  return { firstPlay: first.play, pickNextPlay };
}
