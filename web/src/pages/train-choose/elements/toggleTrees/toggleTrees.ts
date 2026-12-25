import type { RepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree';

// Chooses all the move trees, or clears them if all were already chosen.
export function toggleTrees(
  chosen: ReadonlySet<string>,
  moveTrees: RepertoireMoveTree[],
): ReadonlySet<string> {
  const ids = moveTrees.map(({ id }) => id);
  return ids.every((id) => chosen.has(id))
    ? new Set([...chosen].filter((id) => !ids.includes(id)))
    : new Set([...chosen, ...ids]);
}
