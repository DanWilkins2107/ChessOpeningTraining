import { Chess } from 'chess.ts';
import type { ReadyMadeMoveTree } from '../../src/pages/get-started/shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import type { MoveNode } from '../../src/shared/MoveNode/MoveNode';
import { movesSchema } from '../../src/shared/movesSchema/movesSchema';

export function moveTreeProblems({
  name,
  startFen = new Chess().fen(),
  moves,
}: ReadyMadeMoveTree): string[] {
  const problems = new Chess().validateFen(startFen).valid
    ? [...schemaProblems(moves), ...moveProblems(moves, startFen, [])]
    : [`${startFen} is not a valid start FEN`];
  return problems.map((problem) => `${name}: ${problem}`);
}

const schemaProblems = (moves: MoveNode[]) =>
  movesSchema.safeParse(moves).error?.issues.map(({ message }) => message) ??
  [];

const moveProblems = (
  moves: MoveNode[],
  fen: string,
  lineBefore: string[],
): string[] =>
  moves.flatMap(({ san, children }, index) => {
    const line = [...lineBefore, san];
    if (moves.findIndex((move) => move.san === san) !== index) {
      return [`${line.join(' ')} is in the tree twice`];
    }
    const chess = new Chess(fen);
    const played = chess.move(san);
    if (!played) return [`${line.join(' ')} is illegal`];
    // The app finds moves by their exact SAN.
    if (played.san !== san) {
      return [`${line.join(' ')} should end in ${played.san}`];
    }
    return moveProblems(children, chess.fen(), line);
  });
