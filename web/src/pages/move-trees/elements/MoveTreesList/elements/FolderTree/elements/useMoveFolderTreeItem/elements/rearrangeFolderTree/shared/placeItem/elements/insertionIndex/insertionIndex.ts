import type { TreeDrop } from '../../../../../../../../shared/TreeDrop/TreeDrop';

export function insertionIndex<T extends { id: string }>(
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
