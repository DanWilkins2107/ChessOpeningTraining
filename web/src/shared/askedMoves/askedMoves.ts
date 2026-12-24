// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { MoveNode } from '../MoveNode/MoveNode';
import { Side } from '../Side/Side';

type AskedMove = { path: string[]; confidence: number };

// The player's moves along the path, leaving out those with alternatives: nothing says which one is wanted,
// so the split exercises ask for them instead. A move missing from the tree counts as 0.
export function askedMoves(
  player: Side,
  tree: MoveNode[],
  path: string[],
): AskedMove[] {
  const firstIndex = player === Side.White ? 0 : 1;
  let nodes = tree;
  const moves = path.map((san, index) => {
    const node = nodes.find((candidate) => candidate.san === san);
    const hasAlternatives = node !== undefined && nodes.length > 1;
    nodes = node?.children ?? [];
    return {
      isAsked: index % 2 === firstIndex && !hasAlternatives,
      path: path.slice(0, index + 1),
      confidence: node?.confidence ?? 0,
    };
  });
  return moves
    .filter((move) => move.isAsked)
    .map((move) => ({ path: move.path, confidence: move.confidence }));
}
