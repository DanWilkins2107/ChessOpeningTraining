import { useState } from 'react';
import type { Exercise } from '../../elements/Exercise/Exercise';
import { Side } from '../../shared/Side/Side';
import { ExerciseTrainer } from './elements/ExerciseTrainer/ExerciseTrainer';

// Stub exercises until the training session picks real ones.
const STUB_EXERCISES: Exercise[] = [
  {
    type: 'line',
    side: Side.White,
    path: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4'.split(' '),
  },
  {
    type: 'line',
    side: Side.Black,
    path: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5'.split(' '),
  },
];

export function Train() {
  const [round, setRound] = useState(0);
  const exercise = STUB_EXERCISES[round % STUB_EXERCISES.length];

  return (
    exercise && (
      <ExerciseTrainer
        key={round}
        exercise={exercise}
        onNext={() => setRound(round + 1)}
      />
    )
  );
}
