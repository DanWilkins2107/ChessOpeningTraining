import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { moveNumberText } from '../../../../shared/moveNumberText/moveNumberText';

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
  | { kind: 'open' }
  | { kind: 'close' };

type MoveListItem =
  | MoveRow
  | CommentItem
  | { kind: 'rows'; items: MoveListItem[] }
  | { kind: 'inline'; tokens: InlineToken[] };

// Sidelines nested deeper than this are written inline, as PGN text, so they
// don't indent off the side of the panel.
const ROW_DEPTH = 3;

const isWhite = (ply: number) => ply % 2 === 0;
const moveNumber = (ply: number) => Math.floor(ply / 2) + 1;
const listedMove = (
  { san, comment }: MoveNode,
  line: string[],
): ListedMove => ({
  san,
  comment,
  line: [...line, san],
  label: `${moveNumberText(line.length)} ${san}`,
});

const commentOn = (move: ListedMove): CommentItem[] =>
  move.comment ? [{ kind: 'comment', move }] : [];

function inlineTokens(
  nodes: MoveNode[],
  line: string[],
  numbered = true,
): InlineToken[] {
  const [main, ...sides] = nodes;
  if (!main) return [];
  const ply = line.length;
  const next = [...line, main.san];
  const move = listedMove(main, line);
  const comment = commentOn(move);
  return [
    ...(numbered || isWhite(ply)
      ? [{ kind: 'number' as const, text: moveNumberText(ply) }]
      : []),
    { kind: 'move', move },
    ...comment,
    ...sides.flatMap((side): InlineToken[] => [
      { kind: 'open' },
      ...inlineTokens([side], line),
      { kind: 'close' },
    ]),
    ...inlineTokens(main.children, next, comment.length + sides.length > 0),
  ];
}

function sideline(
  nodes: MoveNode[],
  line: string[],
  depth: number,
): MoveListItem {
  return depth > ROW_DEPTH
    ? { kind: 'inline', tokens: inlineTokens(nodes, line) }
    : { kind: 'rows', items: lineRows(nodes, line, depth) };
}

function lineRows(
  nodes: MoveNode[],
  line: string[],
  depth: number,
  open?: MoveRow,
): MoveListItem[] {
  const [main, ...sides] = nodes;
  if (!main) return open ? [open] : [];
  const ply = line.length;
  const next = [...line, main.san];
  const move = listedMove(main, line);
  const row: MoveRow = isWhite(ply)
    ? { kind: 'row', number: moveNumber(ply), white: move }
    : { kind: 'row', number: moveNumber(ply), ...open, black: move };
  // Where the line branches, or the move has a comment, the row ends early and
  // what it carries goes underneath.
  const under = [
    ...commentOn(move),
    ...sides.map((side) => sideline([side], line, depth + 1)),
  ];
  if (isWhite(ply) && under.length === 0) {
    return lineRows(main.children, next, depth, row);
  }
  return [row, ...under, ...lineRows(main.children, next, depth)];
}

export const moveListItems = (tree: MoveNode[]) => lineRows(tree, [], 0);
