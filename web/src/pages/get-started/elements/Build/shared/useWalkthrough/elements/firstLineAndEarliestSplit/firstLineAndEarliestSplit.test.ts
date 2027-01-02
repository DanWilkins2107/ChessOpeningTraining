import { expect, it } from 'vitest';
import { mapMovesToLineArray } from '../../../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import { parsePgn } from '../../../../../../../../shared/readyMadeMoveTrees/elements/parsePgn/parsePgn';
import { firstLineAndEarliestSplit } from './firstLineAndEarliestSplit';

const twoLinesOf = (pgn: string) =>
  firstLineAndEarliestSplit(mapMovesToLineArray(parsePgn(pgn))).map((line) =>
    line.join(' '),
  );

it('takes the line that splits off earliest, not the next one listed', () => {
  expect(
    twoLinesOf(`
      1. e4 e5 2. Qh5 (2. Bc4 Nf6 3. Qf3 Nc6 4. Ne2 Bc5)
      2... Nc6 3. Bc4 g6 4. Qf3 Nf6 5. Ne2 (5. g4 Nd4 6. Qd1 d5) 5... Bg7
    `),
  ).toEqual([
    'e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6 Ne2 Bg7',
    'e4 e5 Bc4 Nf6 Qf3 Nc6 Ne2 Bc5',
  ]);
});

it('takes the first listed of two lines that split at the same move', () => {
  expect(twoLinesOf('1. e4 e5 (1... c5) (1... c6)')).toEqual([
    'e4 e5',
    'e4 c5',
  ]);
});

it('takes the only line of a tree with one', () => {
  expect(twoLinesOf('1. e4 e5')).toEqual(['e4 e5']);
});
