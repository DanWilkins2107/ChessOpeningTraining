import { findMoveNode } from '../../../../../../../../../../../../../../../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import type { SourceTree } from '../../../../shared/SourceTree/SourceTree';
import { lineMoveName } from '../../elements/NewTreeForm/elements/lineMoveName/lineMoveName';

const countMoves = (moves: MoveNode[]): number =>
  moves.reduce((total, move) => total + 1 + countMoves(move.children), 0);

// What removing the line would take out. Everything removed is in the new tree.
export function lineRemoval({ moves, line }: SourceTree, keepEarlier: boolean) {
  const later = findMoveNode(moves, line)?.children ?? [];
  const movesAfter = countMoves(later);
  const last = lineMoveName(line);
  const laterText = movesAfter === 1 ? 'move' : `${movesAfter} moves`;

  // The new tree starts after the current move, so that move stays here.
  if (!keepEarlier)
    return {
      lines: later.map(({ san }) => [...line, san]),
      movesAfter,
      removed: `the ${laterText} after ${last}`,
      emptiesTree: false,
    };

  let first = line.length - 1;
  while (
    first > 0 &&
    findMoveNode(moves, line.slice(0, first))?.children.length === 1
  )
    first--;
  // The line up to the first move no other line uses
  const from = line.slice(0, first + 1);
  const range =
    first === line.length - 1 ? last : `${lineMoveName(from)} to ${last}`;
  return {
    lines: [from],
    movesAfter,
    removed: movesAfter > 0 ? `${range} and the ${laterText} after` : range,
    emptiesTree: first === 0 && moves.length === 1,
  };
}
