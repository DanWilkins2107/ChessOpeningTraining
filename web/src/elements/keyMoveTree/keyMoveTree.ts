// fallow-ignore-file unused-file -- 7ac03f3f 2027-01-29 landed ahead of training events (7ac03f3f), its first consumer.
import { Chess } from 'chess.ts';
import type { MoveNode } from '../MoveNode/MoveNode';
import { positionKey } from '../positionKey/positionKey';

export type KeyedMoveNode = {
  san: string;
  position: string;
  children: KeyedMoveNode[];
};

export function keyMoveTree(nodes: MoveNode[]): KeyedMoveNode[] {
  return keyMoves(nodes, new Chess());
}

function keyMoves(nodes: MoveNode[], chess: Chess): KeyedMoveNode[] {
  const position = positionKey(chess);
  return nodes.map((node) => {
    if (chess.move(node.san) === null) {
      throw new Error(`${node.san} is illegal from ${position}`);
    }
    const children = keyMoves(node.children, chess);
    chess.undo();
    return { san: node.san, position, children };
  });
}
