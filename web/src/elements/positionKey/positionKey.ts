// fallow-ignore-file unused-file -- 7ac03f3f 2027-01-29 landed ahead of training events (7ac03f3f), its first consumer.
import { Chess } from 'chess.ts';
import type { MoveNode } from '../MoveNode/MoveNode';

export type KeyedMoveNode = {
  san: string;
  position: string;
  children: KeyedMoveNode[];
};

// FEN without the move counters. The en passant square stays only when a
// capture can use it, so transpositions share a key.
export function positionKey(chess: Chess): string {
  const [board, turn, castling, enPassant] = chess.fen().split(' ');
  const canCapture = chess
    .moves({ verbose: true })
    .some((move) => move.flags.includes('e'));
  return [board, turn, castling, canCapture ? enPassant : '-'].join(' ');
}

// Labels each move with the key of the position it is played from.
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
