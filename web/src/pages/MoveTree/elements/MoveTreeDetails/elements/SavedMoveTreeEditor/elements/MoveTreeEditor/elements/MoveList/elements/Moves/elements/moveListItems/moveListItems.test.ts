import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../../../tests-shared/moveNode';
import { BLACK_MOVE_4_FEN } from '../../../../../../../../../../../../../../tests-shared/startPosition';
import type { MoveNode } from '../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { deepSidelines } from '../../../../../../../../../../../../tests-shared/deepSidelines';
import { moveListItems } from './moveListItems';

type MoveListItem = ReturnType<typeof moveListItems>[number];

type InlineToken = Extract<MoveListItem, { kind: 'inline' }>['tokens'][number];
type MoveRow = Extract<MoveListItem, { kind: 'row' }>;

const showToken = (token: InlineToken) => {
  if (token.kind === 'number') return token.text;
  if (token.kind === 'move') return token.move.san;
  if (token.kind === 'comment') return `{${token.move.comment}}`;
  return { openBracket: '(', closeBracket: ')' }[token.kind];
};

const showRow = ({ number, white, black }: MoveRow) =>
  `${number}. ${white?.san ?? '…'}${black ? ` ${black.san}` : ''}`;

const show = (items: MoveListItem[], indent = ''): string[] =>
  items.flatMap((item) => {
    switch (item.kind) {
      case 'row':
        return [`${indent}${showRow(item)}`];
      case 'comment':
        return [`${indent}{${item.move.comment}}`];
      case 'rows':
        return show(item.items, `${indent}  `);
      case 'inline':
        return [`${indent}  ${item.tokens.map(showToken).join(' ')}`];
    }
  });

const chain = (...sans: string[]): MoveNode[] => {
  const [first, ...rest] = sans;
  return first ? [move(first, ...chain(...rest))] : [];
};

it('lists a line with no sidelines two moves a row', () => {
  expect(show(moveListItems(chain('e4', 'e5', 'Nf3', 'Nc6', 'Bc4')))).toEqual([
    '1. e4 e5',
    '2. Nf3 Nc6',
    '3. Bc4',
  ]);
});

it("breaks the row for a sideline to white's move", () => {
  // 1. e4 e5 (1... c5 2. Nf3) 2. Nf3
  const tree = [move('e4', move('e5', move('Nf3')), ...chain('c5', 'Nf3'))];

  expect(show(moveListItems(tree))).toEqual([
    '1. e4 e5',
    '  1. … c5',
    '  2. Nf3',
    '2. Nf3',
  ]);
});

it("breaks the row for a sideline to black's move", () => {
  // 1. e4 (1. d4 d5) 1... e5
  const tree = [move('e4', move('e5')), ...chain('d4', 'd5')];

  expect(show(moveListItems(tree))).toEqual(['1. e4', '  1. d4 d5', '1. … e5']);
});

it('nests sidelines of sidelines a level deeper', () => {
  // 1. e4 e5 (1... c5 2. Nf3 (2. c3)) 2. Nf3
  const tree = [
    move('e4', move('e5', move('Nf3')), move('c5', move('Nf3'), move('c3'))),
  ];

  expect(show(moveListItems(tree))).toEqual([
    '1. e4 e5',
    '  1. … c5',
    '  2. Nf3',
    '    2. c3',
    '2. Nf3',
  ]);
});

it('writes sidelines past three levels deep inline', () => {
  expect(show(moveListItems(deepSidelines))).toEqual([
    '1. e4 e5',
    '  1. … c5',
    '  2. Nf3',
    '    2. c3 d5',
    '      2. … Nf6',
    '      3. e5',
    '        3. Nc3 d5 ( 3... e6 4. Nf3 )',
    '2. Nf3',
  ]);
});

it("numbers black's move after an inline sideline", () => {
  // The deepest sideline is 3. Nc3 d5 4. Nf3 (4. d4) 4... e6
  const deepest = move('Nc3', move('d5', move('Nf3', move('e6')), move('d4')));
  const tree = [
    move(
      'e4',
      move('e5'),
      move(
        'c5',
        move('Nf3'),
        move('c3', move('d5'), move('Nf6', move('e5'), deepest)),
      ),
    ),
  ];

  expect(show(moveListItems(tree))).toContain(
    '        3. Nc3 d5 4. Nf3 ( 4. d4 ) 4... e6',
  );
});

it('breaks the row for a comment, which goes above the sidelines', () => {
  // 1. e4 {Best} (1. d4) 1... e5 {Classical} 2. Nf3
  const tree = [
    {
      ...move('e4', { ...move('e5', move('Nf3')), comment: 'Classical' }),
      comment: 'Best',
    },
    move('d4'),
  ];

  expect(show(moveListItems(tree))).toEqual([
    '1. e4',
    '{Best}',
    '  1. d4',
    '1. … e5',
    '{Classical}',
    '2. Nf3',
  ]);
});

it('carries the line and a numbered label to each move', () => {
  const [row] = moveListItems(chain('e4', 'e5'));

  expect(row).toEqual({
    kind: 'row',
    number: 1,
    white: { san: 'e4', line: ['e4'], label: '1. e4' },
    black: { san: 'e5', line: ['e4', 'e5'], label: '1... e5' },
  });
});

it('lists nothing for an empty tree', () => {
  expect(moveListItems([])).toEqual([]);
});

it('numbers moves on from a start FEN with Black to move', () => {
  // 4... Nf6 (4... d6 5. d4) 5. d4 exd4
  const tree = [...chain('Nf6', 'd4', 'exd4'), ...chain('d6', 'd4')];

  const items = moveListItems(tree, BLACK_MOVE_4_FEN);

  expect(show(items)).toEqual([
    '4. … Nf6',
    '  4. … d6',
    '  5. d4',
    '5. d4 exd4',
  ]);
  expect(items[0]).toMatchObject({
    black: { line: ['Nf6'], label: '4... Nf6' },
  });
});

it('numbers moves on from a start FEN with White to move', () => {
  const afterNf6 =
    'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5';

  expect(show(moveListItems(chain('d4', 'exd4', 'cxd4'), afterNf6))).toEqual([
    '5. d4 exd4',
    '6. cxd4',
  ]);
});

it('numbers inline sidelines on from the start FEN', () => {
  const shown = show(moveListItems(deepSidelines, BLACK_MOVE_4_FEN));

  expect(shown.join()).toContain('6... Nc3 7. d5 ( 7. e6 Nf3 )');
});
