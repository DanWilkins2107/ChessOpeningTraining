import type { MoveListEntryProps } from '../../MoveListEntry';

// An edit copies the changed move and its ancestors, so a variation that still
// has the same node is unchanged all the way down.
export function isSameEntry(
  { item: previous }: MoveListEntryProps,
  { item: next }: MoveListEntryProps,
) {
  if (!('node' in previous && 'node' in next)) return previous === next;
  return (
    previous.node === next.node &&
    previous.ply === next.ply &&
    previous.depth === next.depth
  );
}
