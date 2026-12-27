import type { MoveNode } from '../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { movesAfter } from '../../../../../../../../../../../../../../../../shared/movesAfter/movesAfter';
import type { SourceTree } from '../../../../shared/SourceTree/SourceTree';
import { lineMoveName } from '../lineMoveName/lineMoveName';

const countMoves = (moves: MoveNode[]): number =>
  moves.reduce((total, move) => total + 1 + countMoves(move.children), 0);

// The line up to its first move that no other line uses.
function firstUnsharedMove({ moves, line }: SourceTree): string[] {
  const hasSiblings = (from: string[]) =>
    movesAfter(moves, from.slice(0, -1)).length > 1;
  let from = line;
  while (from.length > 1 && !hasSiblings(from)) from = from.slice(0, -1);
  return from;
}

// Removing the line takes out its moves that no other line uses, and every move
// after it. All of them are in the new tree.
export function lineRemoval(source: SourceTree) {
  const { moves, line } = source;
  const from = firstUnsharedMove(source);
  const last = lineMoveName(line);
  const range =
    from.length === line.length ? last : `${lineMoveName(from)} to ${last}`;
  const laterMoves = countMoves(movesAfter(moves, line));
  const later = laterMoves === 1 ? 'the move' : `the ${laterMoves} moves`;

  return {
    from,
    hasLaterMoves: laterMoves > 0,
    removed: laterMoves > 0 ? `${range} and ${later} after` : range,
    emptiesTree: from.length === 1 && moves.length === 1,
  };
}
