import type { MoveTreeSummary } from '../../../../../../shared/MoveTreeSummary/MoveTreeSummary';

export function toggleTrees(
  chosen: ReadonlySet<string>,
  moveTrees: MoveTreeSummary[],
): ReadonlySet<string> {
  const ids = moveTrees.map(({ id }) => id);
  return ids.every((id) => chosen.has(id))
    ? new Set([...chosen].filter((id) => !ids.includes(id)))
    : new Set([...chosen, ...ids]);
}
