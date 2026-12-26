// fallow-ignore-file unused-file -- 58d97b81 2027-01-29 landed ahead of onboarding's move tree picker (58d97b81), its first consumer.
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';

const TOKENS = /\{([^}]*)\}|\d+\.+|[()]|[^\s(){}]+/g;
const MOVE_NUMBER = /^\d+\.+$/;

// chess.ts's own PGN reader throws sidelines away.
export function parsePgn(pgn: string): MoveNode[] {
  const moves: MoveNode[] = [];
  const outerLines: MoveNode[][] = [];
  let line: MoveNode[] = [];
  let justPlayed: MoveNode | undefined;

  const addMove = (san: string) => {
    justPlayed = { san, children: [] };
    (line.at(-1)?.children ?? moves).push(justPlayed);
    line = [...line, justPlayed];
  };

  const addComment = (comment: string) => {
    if (!justPlayed) throw new Error(`No move just before {${comment}}`);
    justPlayed.comment = comment.replace(/\s+/g, ' ').trim();
    justPlayed = undefined;
  };

  const openSideline = () => {
    outerLines.push(line);
    line = line.slice(0, -1);
    justPlayed = undefined;
  };

  const closeSideline = () => {
    const outerLine = outerLines.pop();
    if (!outerLine) throw new Error('A ) has no matching (');
    line = outerLine;
    justPlayed = undefined;
  };

  const tokens = [...pgn.matchAll(TOKENS)].filter(
    ([token]) => !MOVE_NUMBER.test(token),
  );
  for (const [token, comment] of tokens) {
    if (comment !== undefined) addComment(comment);
    else if (token === '(') openSideline();
    else if (token === ')') closeSideline();
    else addMove(token);
  }

  if (outerLines.length > 0) throw new Error('A ( has no matching )');
  return moves;
}
