// fallow-ignore-file unused-file -- b91f8908 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ChosenMoveTree } from '../ChosenMoveTree/ChosenMoveTree';
import type { Confidence } from '../Confidence/Confidence';
import { keyMoveTree, type KeyMoveTree } from '../keyMoveTree/keyMoveTree';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';

type Side = ChosenMoveTree['side'];
type Trees = Record<Side, MoveNode[]>;

// A move's confidence is shared by every line reaching its position; an untrained move has 0.
export function attachConfidences(
  trees: Trees,
  confidences: Confidence[],
): Trees {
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
  return {
    white: keyMoveTree(trees.white).map(attach('white')),
    black: keyMoveTree(trees.black).map(attach('black')),
  };
}

const confidenceKey = (side: Side, position: string, san: string) =>
  `${side} ${position} ${san}`;
