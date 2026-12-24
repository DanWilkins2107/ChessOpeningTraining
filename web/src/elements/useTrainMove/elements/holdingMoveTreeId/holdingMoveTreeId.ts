// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ChosenMoveTree } from '../../../../shared/ChosenMoveTree/ChosenMoveTree';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import type { Side } from '../../../../shared/Side/Side';

// Combined trees only merge moves with the same path, so a path in them is always whole in at least one tree.
export function holdingMoveTreeId(
  trees: ChosenMoveTree[],
  side: Side,
  path: string[],
): string {
  const tree = trees.find(
    (candidate) => candidate.side === side && holds(candidate.moves, path),
  );
  if (!tree) throw new Error(`No ${side} move tree holds ${path.join(' ')}`);
  return tree.id;
}

const holds = (moves: MoveNode[], [san, ...rest]: string[]): boolean =>
  san === undefined ||
  moves.some((move) => move.san === san && holds(move.children, rest));
