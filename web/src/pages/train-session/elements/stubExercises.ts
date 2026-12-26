import type { ExercisePlay } from '../../../shared/ExercisePlay/ExercisePlay';
import { Side } from '../../../shared/Side/Side';

const paths = (moves: string, asked: number[]) =>
  asked.map((ply) => moves.split(' ').slice(0, ply));

const stub = (
  type: ExercisePlay['type'],
  side: Side,
  toPlay: string[][],
): ExercisePlay => ({ type, side, toPlay, done: [], missed: false });

export const STUB_EXERCISES = {
  line: stub(
    'line',
    Side.White,
    paths('e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3', [5, 7, 9]),
  ),
  split: stub(
    'split',
    Side.White,
    ['Nc6', 'Nf6', 'd6'].map((reply) => ['e4', 'e5', 'Nf3', reply]),
  ),
  own: stub(
    'ownSplit',
    Side.White,
    ['Bb5', 'Bc4', 'd4'].map((move) => ['e4', 'e5', 'Nf3', 'Nc6', move]),
  ),
  // The repertoire is Black's, so the user plays White.
  other: stub(
    'otherColour',
    Side.Black,
    paths('e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2', [5, 7, 9]),
  ),
};
export type StubName = keyof typeof STUB_EXERCISES;
export const STUB_NAMES: StubName[] = ['line', 'split', 'own', 'other'];
