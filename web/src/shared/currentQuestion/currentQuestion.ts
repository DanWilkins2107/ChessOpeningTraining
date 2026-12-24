// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ExercisePlay } from '../ExercisePlay/ExercisePlay';
import { Side } from '../Side/Side';

type Question = {
  position: string[];
  toMove: Side;
  expected: string[];
  found: string[];
};

// What is asked now, or undefined once the exercise is over. position is the moves already on the board.
export function currentQuestion(play: ExercisePlay): Question | undefined {
  if (play.toPlay.length === 0) return undefined;
  const position = play.toPlay[0].slice(0, -1);
  // Asked paths share one line or one split, so those of equal length are alternatives here.
  const sansHere = (paths: string[][]) =>
    paths
      .filter((path) => path.length === position.length + 1)
      .map((path) => path[position.length]);
  return {
    position,
    toMove: position.length % 2 === 0 ? Side.White : Side.Black,
    expected: sansHere(play.toPlay),
    found: sansHere(play.done),
  };
}
