import { expect, it } from 'vitest';
import { keptRowIds } from './keptRowIds';

const parentIds = new Map([
  ['root', null],
  ['child', 'root'],
  ['other', 'root'],
  ['leaf', 'child'],
  ['tree', 'child'],
]);

it.each([
  { expanded: true },
  { editing: 'rename' as const },
  { editing: 'delete' as const },
  { namingForm: { naming: 'folder' as const, modal: false } },
  { namingForm: { naming: 'moveTree' as const, modal: true } },
])('keeps the path to an active row %o without its siblings', (row) => {
  expect(
    keptRowIds({ leaf: row, other: { expanded: false } }, parentIds),
  ).toEqual(new Set(['root', 'child', 'leaf']));
});

it('keeps both active paths through a shared parent', () => {
  expect(
    keptRowIds(
      { tree: { editing: 'rename' }, leaf: { expanded: true } },
      parentIds,
    ),
  ).toEqual(new Set(['root', 'child', 'leaf', 'tree']));
});

it('drops the path once the last edit closes', () => {
  expect(keptRowIds({ tree: { editing: undefined } }, parentIds)).toEqual(
    new Set(),
  );
});
