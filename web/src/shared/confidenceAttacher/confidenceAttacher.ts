import type { CombinedMoveTrees } from '../CombinedMoveTrees/CombinedMoveTrees';
import type { Confidence } from '../Confidence/Confidence';
import {
  keyMoveTree,
  type KeyMoveTree,
} from './elements/keyMoveTree/keyMoveTree';
import type { MoveNode } from '../MoveNode/MoveNode';
import { Side } from '../Side/Side';

// Keying the trees replays every move, which is slow, so it's done once for any number of confidence changes.
export function confidenceAttacher(
  combined: CombinedMoveTrees[],
): (confidences: Confidence[]) => CombinedMoveTrees[] {
  const keyedTrees = combined.map(({ startFen, white, black }) => ({
    startFen,
    white: keyMoveTree(white, startFen),
    black: keyMoveTree(black, startFen),
  }));
  return (confidences) => {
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
        confidence:
          known.get(confidenceKey(side, node.position, node.san)) ?? 0,
        children: node.children.map(attach(side)),
      });
    return keyedTrees.map(({ startFen, white, black }) => ({
      startFen,
      white: white.map(attach(Side.White)),
      black: black.map(attach(Side.Black)),
    }));
  };
}

const confidenceKey = (side: Side, position: string, san: string) =>
  `${side} ${position} ${san}`;
