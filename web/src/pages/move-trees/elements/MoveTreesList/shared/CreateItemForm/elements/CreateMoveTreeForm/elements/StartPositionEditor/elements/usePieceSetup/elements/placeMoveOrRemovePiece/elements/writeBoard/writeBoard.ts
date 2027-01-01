import { boardAxes } from '../../../../../../../../../../../../../../../../shared/boardAxes/boardAxes';
import { PIECE_LETTERS } from './writeBoard.constants';
import type { readPlacement } from '../../../../../../../../../../../../../../../../shared/readPlacement/readPlacement';
import { Side } from '../../../../../../../../../../../../../../../../shared/Side/Side';

export function writeBoard(
  placement: ReturnType<typeof readPlacement>,
): string {
  const { files, ranks } = boardAxes(Side.White);
  return ranks
    .map((rank) =>
      files
        .map((file) => {
          const piece = placement.get(file + rank);
          return piece ? PIECE_LETTERS.get(piece) : '1';
        })
        .join('')
        .replace(/1+/g, (empty) => String(empty.length)),
    )
    .join('/');
}
