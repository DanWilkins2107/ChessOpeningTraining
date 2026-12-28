import type { MoveNode } from '../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { movesAfter } from '../../../../../../../../../../../../../../../../shared/movesAfter/movesAfter';
import type { SourceTree } from '../../../../shared/SourceTree/SourceTree';
import { lineMoveName } from '../lineMoveName/lineMoveName';

const countMoves = (moves: MoveNode[]): number =>
  moves.reduce((total, move) => total + 1 + countMoves(move.children), 0);

// The line up to its first move that no other line uses.
function lineToFirstUnsharedMove({ moves, line }: SourceTree): string[] {
  const hasSiblings = (path: string[]) =>
    movesAfter(moves, path.slice(0, -1)).length > 1;
  let path = line;
  while (path.length > 1 && !hasSiblings(path)) path = path.slice(0, -1);
  return path;
}

// Removing the line takes out its moves that no other line uses, and every move
// after it. All of them are in the new tree.
export function lineRemoval(source: SourceTree) {
  const { moves, line, startFen } = source;
  const lineToFirstRemovedMove = lineToFirstUnsharedMove(source);
  const last = lineMoveName(line, startFen);
  const range =
    lineToFirstRemovedMove.length === line.length
      ? last
      : `${lineMoveName(lineToFirstRemovedMove, startFen)} to ${last}`;
  const laterMoveCount = countMoves(movesAfter(moves, line));
  const laterMovesText =
    laterMoveCount === 1 ? 'the move' : `the ${laterMoveCount} moves`;

  return {
    lineToFirstRemovedMove,
    hasLaterMoves: laterMoveCount > 0,
    removedMovesText:
      laterMoveCount > 0 ? `${range} and ${laterMovesText} after` : range,
    emptiesTree: lineToFirstRemovedMove.length === 1 && moves.length === 1,
  };
}
