import { confidenceAttacher } from '../../../../shared/confidenceAttacher/confidenceAttacher';
import type { CombinedMoveTrees } from '../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { Confidence } from '../../../../shared/Confidence/Confidence';
import { deriveExercises } from './elements/deriveExercises/deriveExercises';
import type { DerivedExercise } from './shared/DerivedExercise/DerivedExercise';
import { refreshExercises } from './elements/refreshExercises/refreshExercises';

type TreesWithExercises = {
  trees: CombinedMoveTrees;
  exercises: DerivedExercise[];
};

export function exerciseDeriver(combined: CombinedMoveTrees[]) {
  const attachConfidences = confidenceAttacher(combined);
  // Only saves work: the result is the same whatever was derived before.
  let lastDerived: TreesWithExercises[] | undefined;
  return (confidences: Confidence[]) => {
    const derived = attachConfidences(confidences).map((trees, index) => ({
      trees,
      exercises: lastDerived
        ? refreshExercises(
            lastDerived[index].exercises,
            lastDerived[index].trees,
            trees,
          )
        : deriveExercises([trees]),
    }));
    lastDerived = derived;
    return {
      trees: derived.map(({ trees }) => trees),
      exercises: derived.flatMap(({ exercises }) => exercises),
    };
  };
}
