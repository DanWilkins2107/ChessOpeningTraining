import type { ExercisePlay } from '../../../../../../shared/ExercisePlay/ExercisePlay';
import { normaliseStartFen } from '../../../../../../shared/normaliseStartFen/normaliseStartFen';
import type { Side } from '../../../../../../shared/Side/Side';

const exercise = (
  type: ExercisePlay['type'],
  side: Side,
  toPlay: string[][],
): ExercisePlay => ({
  type,
  side,
  startFen: normaliseStartFen(),
  toPlay,
  done: [],
  missed: false,
});

const line = (
  type: 'line' | 'otherColour',
  side: Side,
  moves: string,
  firstQuestionPlyIndex: number,
) => {
  const path = moves.split(' ');
  const questions = path
    .map((_, i) => path.slice(0, i + 1))
    .filter(
      (_, i) =>
        i >= firstQuestionPlyIndex && (i - firstQuestionPlyIndex) % 2 === 0,
    );
  return exercise(type, side, questions);
};

const split = (
  type: 'split' | 'ownSplit',
  side: Side,
  moves: string,
  replies: string[],
) =>
  exercise(
    type,
    side,
    replies.map((reply) => [...moves.split(' '), reply]),
  );

export const STUB_LINES: ExercisePlay[] = [
  line('line', 'white', 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', 0),
  split('split', 'white', 'e4', ['e5', 'c5', 'e6', 'c6']),
  line('line', 'black', 'e4 c6 d4 d5 e5 Bf5', 1),
  split('ownSplit', 'white', 'e4 e5 Nf3 Nc6', ['Bb5', 'Bc4', 'd4']),
  line('otherColour', 'black', 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4', 2),
  split('split', 'black', 'e4 c6 d4 d5', ['Nc3', 'e5', 'exd5']),
  line('line', 'white', 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3', 4),
  line('otherColour', 'white', 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4', 1),
  split('ownSplit', 'black', 'd4', ['d5', 'Nf6']),
  line('line', 'white', 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3', 2),
];
