import { attachConfidences } from '../../../../shared/attachConfidences/attachConfidences';
import type { CombinedMoveTrees } from '../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { Confidence } from '../../../../shared/Confidence/Confidence';
import { deriveExercises } from './elements/deriveExercises/deriveExercises';
import type { DerivedExercise } from './shared/DerivedExercise/DerivedExercise';
import { refreshExercises } from './elements/refreshExercises/refreshExercises';

type Derived = { trees: CombinedMoveTrees; exercises: DerivedExercise[] };

export function exerciseDeriver(combined: CombinedMoveTrees[]) {
  const attach = attachConfidences(combined);
  // Only saves work: the result is the same whatever was derived before.
  let last: Derived[] | undefined;
  return (confidences: Confidence[]) => {
    const derived = attach(confidences).map((trees, index) => ({
      trees,
      exercises: last
        ? refreshExercises(last[index].exercises, last[index].trees, trees)
        : deriveExercises([trees]),
    }));
    last = derived;
    return {
      trees: derived.map(({ trees }) => trees),
      exercises: derived.flatMap(({ exercises }) => exercises),
    };
  };
}
