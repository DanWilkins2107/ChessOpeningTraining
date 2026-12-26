import { findMoveNode } from '../../../../../../../../../../../../../../../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import type { SourceTree } from '../../../../shared/SourceTree/SourceTree';
import { lineMoveName } from '../../elements/NewTreeForm/elements/lineMoveName/lineMoveName';

const countMoves = (moves: MoveNode[]): number =>
  moves.reduce((total, move) => total + 1 + countMoves(move.children), 0);

// What removing the line would take out: only the moves no other line uses.
export function lineRemoval({ moves, line }: SourceTree) {
  let first = line.length - 1;
  while (
    first > 0 &&
    findMoveNode(moves, line.slice(0, first))?.children.length === 1
  )
    first--;
  // The line up to the first removed move
  const from = line.slice(0, first + 1);
  const last = lineMoveName(line);
  return {
    from,
    removed:
      first === line.length - 1 ? last : `${lineMoveName(from)} to ${last}`,
    movesAfter: countMoves(findMoveNode(moves, line)?.children ?? []),
    emptiesTree: first === 0 && moves.length === 1,
  };
}
