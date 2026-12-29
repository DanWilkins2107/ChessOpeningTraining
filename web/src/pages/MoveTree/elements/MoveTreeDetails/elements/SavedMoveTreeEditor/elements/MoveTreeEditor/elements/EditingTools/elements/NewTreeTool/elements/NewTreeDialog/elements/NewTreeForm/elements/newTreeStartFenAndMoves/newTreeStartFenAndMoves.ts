import type { MoveNode } from '../../../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { linePosition } from '../../../../../../../../../../../../../../../../../../shared/linePosition/linePosition';
import { movesAfter } from '../../../../../../../../../../../../../../../../../../shared/movesAfter/movesAfter';
import type { SourceTree } from '../../../../../../shared/SourceTree/SourceTree';
import type { NewTreeOptions } from '../../../../shared/NewTreeOptions/NewTreeOptions';
import { lineMoves } from './elements/lineMoves/lineMoves';

type NewTreeStartFenAndMoves = { startFen: string | null; moves: MoveNode[] };

// The position a new tree starts from, and the moves it starts with.
export function newTreeStartFenAndMoves(
  { moves, line, startFen }: SourceTree,
  { includeEarlierMoves, removeFromExistingTree }: NewTreeOptions,
): NewTreeStartFenAndMoves {
  // Later moves only come along when they're removed from the existing tree.
  const laterMoves = removeFromExistingTree ? movesAfter(moves, line) : [];
  if (includeEarlierMoves)
    return { startFen, moves: lineMoves(moves, line, laterMoves) };

  return {
    startFen: linePosition(line, startFen ?? undefined).value,
    moves: laterMoves,
  };
}
