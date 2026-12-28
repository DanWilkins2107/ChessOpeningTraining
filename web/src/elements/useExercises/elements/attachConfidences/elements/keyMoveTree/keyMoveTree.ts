import { Chess } from 'chess.ts';
import type { State } from 'chess.ts/dist/types.js';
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
  return keyMoves(nodes, new Chess(startFen).state);
}

function keyMoves(nodes: MoveNode[], state: State): KeyMoveTree[] {
  if (nodes.length === 0) return [];
  const position = positionKey(state.fen);
  return nodes.map((node) => {
    const next = playSan(state, node.san);
    if (!next) throw new Error(`${node.san} is illegal from ${position}`);
    return { san: node.san, position, children: keyMoves(node.children, next) };
  });
}
