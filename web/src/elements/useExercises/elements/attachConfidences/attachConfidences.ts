import type { CombinedMoveTrees } from '../../../../shared/CombinedMoveTrees/CombinedMoveTrees.ts';
import type { Confidence } from '../../../../shared/Confidence/Confidence.ts';
import {
  keyMoveTree,
  type KeyMoveTree,
} from './elements/keyMoveTree/keyMoveTree.ts';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode.ts';
import { Side } from '../../../../shared/Side/Side.ts';

export function attachConfidences(
  combined: CombinedMoveTrees[],
  confidences: Confidence[],
): CombinedMoveTrees[] {
  const known = new Map(
    confidences.map((found) => [
      confidenceKey(found.side, found.position, found.san),
      found.confidence,
    ]),
  );
  const attach =
    (side: Side) =>
    (node: KeyMoveTree): MoveNode => ({
      san: node.san,
      confidence: known.get(confidenceKey(side, node.position, node.san)) ?? 0,
      children: node.children.map(attach(side)),
    });
  return combined.map(({ startFen, white, black }) => ({
    startFen,
    white: keyMoveTree(white, startFen).map(attach(Side.White)),
    black: keyMoveTree(black, startFen).map(attach(Side.Black)),
  }));
}

const confidenceKey = (side: Side, position: string, san: string) =>
  `${side} ${position} ${san}`;
