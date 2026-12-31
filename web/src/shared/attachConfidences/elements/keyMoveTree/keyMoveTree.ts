import { Chess } from 'chess.ts';
import type { MoveNode } from '../../../MoveNode/MoveNode';
import { positionKey } from '../../../positionKey/positionKey';
import { playSan } from './elements/playSan/playSan';

export type KeyMoveTree = {
  san: string;
  position: string;
  children: KeyMoveTree[];
};

export function keyMoveTree(
  nodes: MoveNode[],
  startFen: string,
): KeyMoveTree[] {
  if (nodes.length === 0) return [];
  const chess = new Chess(startFen);
  const position = positionKey(chess);
  return nodes.map((node) => {
    const stateAfterMove = playSan(chess.state, node.san);
    if (!stateAfterMove)
      throw new Error(`${node.san} is illegal from ${position}`);
    return {
      san: node.san,
      position,
      children: keyMoveTree(node.children, stateAfterMove.fen),
    };
  });
}
