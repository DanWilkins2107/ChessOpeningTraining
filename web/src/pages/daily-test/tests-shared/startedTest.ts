import type { TestLine } from '../../../../../supabase/functions/start-daily-test/TestLine';
import type { Side } from '../../../shared/Side/Side';
import { START_FEN } from '../../../tests-shared/startPosition';
import type { StartedTest } from '../elements/TodaysTest/shared/StartedTest/StartedTest';

const line = (
  type: 'line' | 'otherColour',
  side: Side,
  moves: string,
  firstAskedIndex: number,
): TestLine => {
  const path = moves.split(' ');
  return {
    type,
    side,
    startFen: START_FEN,
    path,
    askedMoveIndexes: path
      .map((_, index) => index)
      .filter(
        (index) =>
          index >= firstAskedIndex && (index - firstAskedIndex) % 2 === 0,
      ),
  };
};

const splitLine = (
  type: 'split' | 'ownSplit',
  side: Side,
  moves: string,
  replies: string[],
): TestLine => ({
  type,
  side,
  startFen: START_FEN,
  path: moves.split(' '),
  replies,
});

export const TEST_LINES: TestLine[] = [
  line('line', 'white', 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', 0),
  splitLine('split', 'white', 'e4', ['e5', 'c5', 'e6', 'c6']),
  line('line', 'black', 'e4 c6 d4 d5 e5 Bf5', 1),
  splitLine('ownSplit', 'white', 'e4 e5 Nf3 Nc6', ['Bb5', 'Bc4', 'd4']),
  line('otherColour', 'black', 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4', 2),
  splitLine('split', 'black', 'e4 c6 d4 d5', ['Nc3', 'e5', 'exd5']),
  line('line', 'white', 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3', 4),
  line('otherColour', 'white', 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4', 1),
  splitLine('ownSplit', 'black', 'd4', ['d5', 'Nf6']),
  line('line', 'white', 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3', 2),
];

export const startedTest = (
  progress: Partial<StartedTest> = {},
): StartedTest => ({
  lines: TEST_LINES,
  line_index: 0,
  move_index: 0,
  results: [],
  score: null,
  ...progress,
});
