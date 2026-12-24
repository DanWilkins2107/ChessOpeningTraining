import type { TreeDrop } from '../../../../../../shared/TreeDrop/TreeDrop';

type Item = { id: string };

type Parentage<T> = {
  parentOf: (item: T) => string | null;
  reparent: (item: T, parentId: string | null) => T;
};

// Moves one item of a list to where drop says, returning the new list and its
// position among its new siblings, or null when nothing would change.
export function placeItem<T extends Item>(
  items: T[],
  id: string,
  drop: TreeDrop,
  { parentOf, reparent }: Parentage<T>,
): { items: T[]; position: number } | null {
  const item = items.find((candidate) => candidate.id === id);
  if (item === undefined) return null;
  const rest = items.filter((candidate) => candidate !== item);
  const index = insertionIndex(rest, drop, parentOf);
  if (index === -1) return null;
  const moved = reparent(item, drop.parentId);
  const placed = [...rest.slice(0, index), moved, ...rest.slice(index)];
  const siblingsOf = (list: T[]) =>
    list.filter((candidate) => parentOf(candidate) === drop.parentId);
  const position = siblingsOf(placed).indexOf(moved);
  const unchanged =
    parentOf(item) === drop.parentId &&
    siblingsOf(items).indexOf(item) === position;
  return unchanged ? null : { items: placed, position };
}

// Into a folder goes after its last item; beside a row goes before or after
// it. -1 when the target row is gone.
function insertionIndex<T extends Item>(
  rest: T[],
  drop: TreeDrop,
  parentOf: (item: T) => string | null,
): number {
  if (drop.mode === 'into') {
    return rest.reduce(
      (after, candidate, index) =>
        parentOf(candidate) === drop.parentId ? index + 1 : after,
      0,
    );
  }
  const target = rest.findIndex((candidate) => candidate.id === drop.targetId);
  if (target === -1) return -1;
  return drop.mode === 'before' ? target : target + 1;
}
