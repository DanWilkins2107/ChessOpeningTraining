import type { MoveNode } from '../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { firstPly } from '../../../../../../shared/firstPly/firstPly';
import { moveNumberText } from '../../../../../../shared/moveNumberText/moveNumberText';

// label names the move with its number, "2. Nf3" or "1... c5", for screen
// readers.
type ListedMove = {
  san: string;
  line: string[];
  label: string;
  comment?: string;
};

type CommentItem = { kind: 'comment'; move: ListedMove };

type MoveRow = { kind: 'row'; number: number } & (
  | { white: ListedMove; black?: ListedMove }
  | { white?: undefined; black: ListedMove }
);

type InlineToken =
  | { kind: 'number'; text: string }
  | { kind: 'move'; move: ListedMove }
  | CommentItem
  | { kind: 'openBracket' }
  | { kind: 'closeBracket' };

type Variation = {
  node: MoveNode;
  line: string[];
  ply: number;
  depth: number;
};

type MoveListItem =
  | MoveRow
  | CommentItem
  | (Variation & { kind: 'rows'; items: MoveListItem[] })
  | (Variation & { kind: 'inline'; tokens: InlineToken[] });

// Sidelines nested deeper than this are written inline, as PGN text, so they
// don't indent off the side of the panel.
const ROW_DEPTH = 3;

const isWhite = (ply: number) => ply % 2 === 0;
const moveNumber = (ply: number) => Math.floor(ply / 2) + 1;
const listedMove = (
  { san, comment }: MoveNode,
  line: string[],
  ply: number,
): ListedMove => ({
  san,
  comment,
  line: [...line, san],
  label: `${moveNumberText(ply)} ${san}`,
});

const commentOn = (move: ListedMove): CommentItem[] =>
  move.comment ? [{ kind: 'comment', move }] : [];

function inlineTokens(
  nodes: MoveNode[],
  line: string[],
  ply: number,
  numbered = true,
): InlineToken[] {
  const [main, ...sides] = nodes;
  if (!main) return [];
  const next = [...line, main.san];
  const move = listedMove(main, line, ply);
  const comment = commentOn(move);
  return [
    ...(numbered || isWhite(ply)
      ? [{ kind: 'number' as const, text: moveNumberText(ply) }]
      : []),
    { kind: 'move', move },
    ...comment,
    ...sides.flatMap((side): InlineToken[] => [
      { kind: 'openBracket' },
      ...inlineTokens([side], line, ply),
      { kind: 'closeBracket' },
    ]),
    ...inlineTokens(
      main.children,
      next,
      ply + 1,
      comment.length + sides.length > 0,
    ),
  ];
}

function sideline(
  node: MoveNode,
  line: string[],
  ply: number,
  depth: number,
): MoveListItem {
  // Defer layout until the list knows this variation needs rendering.
  const variation = { node, line: [...line, node.san], ply, depth };
  return depth > ROW_DEPTH
    ? {
        ...variation,
        kind: 'inline',
        get tokens() {
          return inlineTokens([node], line, ply);
        },
      }
    : {
        ...variation,
        kind: 'rows',
        get items() {
          return lineRows([node], line, ply, depth);
        },
      };
}

function lineRows(
  nodes: MoveNode[],
  line: string[],
  ply: number,
  depth: number,
  rowAwaitingBlack?: MoveRow,
): MoveListItem[] {
  const [main, ...sides] = nodes;
  if (!main) return rowAwaitingBlack ? [rowAwaitingBlack] : [];
  const next = [...line, main.san];
  const move = listedMove(main, line, ply);
  const row: MoveRow = isWhite(ply)
    ? { kind: 'row', number: moveNumber(ply), white: move }
    : {
        kind: 'row',
        number: moveNumber(ply),
        ...rowAwaitingBlack,
        black: move,
      };
  // Where the line branches, or the move has a comment, the row ends early and
  // what it carries goes underneath.
  const commentsAndSidelines = [
    ...commentOn(move),
    ...sides.map((side) => sideline(side, line, ply, depth + 1)),
  ];
  if (isWhite(ply) && commentsAndSidelines.length === 0) {
    return lineRows(main.children, next, ply + 1, depth, row);
  }
  return [
    row,
    ...commentsAndSidelines,
    ...lineRows(main.children, next, ply + 1, depth),
  ];
}

export const moveListItems = (tree: MoveNode[], startFen?: string | null) =>
  lineRows(tree, [], firstPly(startFen), 0);
