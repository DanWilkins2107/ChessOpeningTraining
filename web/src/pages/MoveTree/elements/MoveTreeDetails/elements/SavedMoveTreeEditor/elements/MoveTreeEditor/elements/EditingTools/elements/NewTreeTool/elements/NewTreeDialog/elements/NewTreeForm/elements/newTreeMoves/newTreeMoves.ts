import { findMoveNode } from '../../../../../../../../../../../../../../../../../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import type { SourceTree } from '../../../../../../shared/SourceTree/SourceTree';
import { lineMoves } from '../lineMoves/lineMoves';

// Later moves only come along when they're removed from the existing tree.
export function newTreeMoves(
  { moves, line }: SourceTree,
  keepEarlier: boolean,
  removeLine: boolean,
): MoveNode[] {
  const later = removeLine ? (findMoveNode(moves, line)?.children ?? []) : [];
  if (!keepEarlier) return later;
  const copy = lineMoves(moves, line);
  const end = findMoveNode(copy, line);
  if (end) end.children = later;
  return copy;
}
