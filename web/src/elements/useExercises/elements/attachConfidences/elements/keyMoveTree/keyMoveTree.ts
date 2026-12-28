import { Chess } from 'chess.ts';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode.ts';
import { positionKey } from '../../../../../../shared/positionKey/positionKey.ts';
import { playSan } from './elements/playSan/playSan.ts';

export type KeyMoveTree = {
  san: string;
  position: string;
  children: KeyMoveTree[];
};

export function keyMoveTree(
  nodes: MoveNode[],
  startFen: string,
): KeyMoveTree[] {
  return keyMoves(nodes, new Chess(startFen));
}

function keyMoves(nodes: MoveNode[], chess: Chess): KeyMoveTree[] {
  const position = positionKey(chess);
  return nodes.map((node) => {
    if (!playSan(chess, node.san)) {
      throw new Error(`${node.san} is illegal from ${position}`);
    }
    const children = keyMoves(node.children, chess);
    chess.undo();
    return { san: node.san, position, children };
  });
}
