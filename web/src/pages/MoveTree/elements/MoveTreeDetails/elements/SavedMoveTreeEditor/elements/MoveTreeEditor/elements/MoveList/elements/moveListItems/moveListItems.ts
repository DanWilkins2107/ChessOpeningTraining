import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';

// label names the move with its number, "2. Nf3" or "1... c5", for screen
// readers.
type ListedMove = { san: string; line: string[]; label: string };

type MoveRow = {
  kind: 'row';
  number: number;
  white?: ListedMove;
  black?: ListedMove;
};

type InlineToken =
  | { kind: 'number'; text: string }
  | { kind: 'move'; move: ListedMove }
  | { kind: 'open' }
  | { kind: 'close' };

type MoveListItem =
  | MoveRow
  | { kind: 'rows'; items: MoveListItem[] }
  | { kind: 'inline'; tokens: InlineToken[] };

// Sidelines nested deeper than this are written inline, as PGN text, so they
// don't indent off the side of the panel.
const ROW_DEPTH = 3;

// Plies are counted from move 1, so a tree starting from a later position starts
// at a later ply.
const firstPly = (startFen?: string) => {
  if (startFen === undefined) return 0;
  const fields = startFen.split(' ');
  return (Number(fields[5]) - 1) * 2 + (fields[1] === 'b' ? 1 : 0);
};

const isWhite = (ply: number) => ply % 2 === 0;
const moveNumber = (ply: number) => Math.floor(ply / 2) + 1;
const numberText = (ply: number) =>
  `${moveNumber(ply)}${isWhite(ply) ? '.' : '...'}`;
const listedMove = (san: string, line: string[], ply: number): ListedMove => ({
  san,
  line: [...line, san],
  label: `${numberText(ply)} ${san}`,
});

// "12. Nf3 Nc6 (12... a6 13. a4) 13. d4"
function inlineTokens(
  nodes: MoveNode[],
  line: string[],
  ply: number,
  numbered = true,
): InlineToken[] {
  const [main, ...sides] = nodes;
  if (!main) return [];
  const next = [...line, main.san];
  return [
    ...(numbered || isWhite(ply)
      ? [{ kind: 'number' as const, text: numberText(ply) }]
      : []),
    { kind: 'move', move: listedMove(main.san, line, ply) },
    ...sides.flatMap((side): InlineToken[] => [
      { kind: 'open' },
      ...inlineTokens([side], line, ply),
      { kind: 'close' },
    ]),
    ...inlineTokens(main.children, next, ply + 1, sides.length > 0),
  ];
}

function sideline(
  nodes: MoveNode[],
  line: string[],
  ply: number,
  depth: number,
): MoveListItem {
  return depth > ROW_DEPTH
    ? { kind: 'inline', tokens: inlineTokens(nodes, line, ply) }
    : { kind: 'rows', items: lineRows(nodes, line, ply, depth) };
}

// A row holds a white and a black move. Where the line branches the row ends
// early and each sideline goes underneath it, one level deeper.
function lineRows(
  nodes: MoveNode[],
  line: string[],
  ply: number,
  depth: number,
  open?: MoveRow,
): MoveListItem[] {
  const [main, ...sides] = nodes;
  if (!main) return open ? [open] : [];
  const next = [...line, main.san];
  const move = listedMove(main.san, line, ply);
  const row: MoveRow = isWhite(ply)
    ? { kind: 'row', number: moveNumber(ply), white: move }
    : { kind: 'row', number: moveNumber(ply), ...open, black: move };
  if (isWhite(ply) && sides.length === 0) {
    return lineRows(main.children, next, ply + 1, depth, row);
  }
  return [
    row,
    ...sides.map((side) => sideline([side], line, ply, depth + 1)),
    ...lineRows(main.children, next, ply + 1, depth),
  ];
}

export const moveListItems = (tree: MoveNode[], startFen?: string) =>
  lineRows(tree, [], firstPly(startFen), 0);
