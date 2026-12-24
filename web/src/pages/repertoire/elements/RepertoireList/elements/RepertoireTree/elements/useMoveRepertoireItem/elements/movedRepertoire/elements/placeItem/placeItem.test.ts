import { expect, it } from 'vitest';
import { placeItem } from './placeItem';

type Row = { id: string; parent: string | null };

const parentage = {
  parentOf: (row: Row) => row.parent,
  reparent: (row: Row, parent: string | null) => ({ ...row, parent }),
};

// Flat list as the server orders it: a, b and c at the top, x and y in f.
const rows: Row[] = [
  { id: 'a', parent: null },
  { id: 'x', parent: 'f' },
  { id: 'b', parent: null },
  { id: 'y', parent: 'f' },
  { id: 'c', parent: null },
];

const placedIds = (placed: ReturnType<typeof placeItem<Row>>) =>
  placed?.items.map(({ id, parent }) => `${id}:${parent ?? '-'}`);

it('moves an item before a sibling, giving its new position', () => {
  // Given a, b and c at the top level
  // When c is dropped before a
  const placed = placeItem(
    rows,
    'c',
    { mode: 'before', targetId: 'a', parentId: null },
    parentage,
  );

  // Then c comes first among them
  expect(placedIds(placed)).toEqual(['c:-', 'a:-', 'x:f', 'b:-', 'y:f']);
  expect(placed?.position).toBe(0);
});

it('moves an item after a sibling in another parent, reparenting it', () => {
  // Given b at the top level
  // When b is dropped after x, in folder f
  const placed = placeItem(
    rows,
    'b',
    { mode: 'after', targetId: 'x', parentId: 'f' },
    parentage,
  );

  // Then b sits between x and y in f
  expect(placedIds(placed)).toEqual(['a:-', 'x:f', 'b:f', 'y:f', 'c:-']);
  expect(placed?.position).toBe(1);
});

it('moves an item into a folder after its last item', () => {
  // Given a at the top level
  // When a is dropped into folder f
  const placed = placeItem(
    rows,
    'a',
    { mode: 'into', targetId: 'f', parentId: 'f' },
    parentage,
  );

  // Then a is last in f
  expect(placedIds(placed)).toEqual(['x:f', 'b:-', 'y:f', 'a:f', 'c:-']);
  expect(placed?.position).toBe(2);
});

it('moves an item into an empty folder at position 0', () => {
  // Given folder g holds nothing
  // When c is dropped into g
  const placed = placeItem(
    rows,
    'c',
    { mode: 'into', targetId: 'g', parentId: 'g' },
    parentage,
  );

  // Then c is the only item in g
  expect(placed?.items.find(({ id }) => id === 'c')).toEqual({
    id: 'c',
    parent: 'g',
  });
  expect(placed?.position).toBe(0);
});

it('changes nothing when an item lands where it already is', () => {
  // Given a, b and c in order, and y last in f
  // When b is dropped after a, or y into f
  // Then nothing moves
  expect(
    placeItem(
      rows,
      'b',
      { mode: 'after', targetId: 'a', parentId: null },
      parentage,
    ),
  ).toBeNull();
  expect(
    placeItem(
      rows,
      'y',
      { mode: 'into', targetId: 'f', parentId: 'f' },
      parentage,
    ),
  ).toBeNull();
});

it('changes nothing when the item or its target row is gone', () => {
  // Given rows that no longer hold z
  // When z is dropped, or a is dropped beside z
  // Then nothing moves
  expect(
    placeItem(
      rows,
      'z',
      { mode: 'before', targetId: 'a', parentId: null },
      parentage,
    ),
  ).toBeNull();
  expect(
    placeItem(
      rows,
      'a',
      { mode: 'before', targetId: 'z', parentId: null },
      parentage,
    ),
  ).toBeNull();
});
