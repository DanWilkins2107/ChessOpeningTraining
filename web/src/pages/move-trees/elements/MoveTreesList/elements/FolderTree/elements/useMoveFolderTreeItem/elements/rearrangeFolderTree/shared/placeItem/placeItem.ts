import type { TreeDrop } from '../../../../../../shared/TreeDrop/TreeDrop';
import { insertionIndex } from './elements/insertionIndex/insertionIndex';

type Item = { id: string };

type Parentage<T> = {
  parentOf: (item: T) => string | null;
  reparent: (item: T, parentId: string | null) => T;
};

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
  const unchanged = siblingsOf(items).indexOf(item) === position;
  return unchanged ? null : { items: placed, position };
}
