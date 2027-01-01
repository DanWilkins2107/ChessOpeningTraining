import type { TreeRow } from '../../../../shared/TreeRow/TreeRow';

export const readRow = ({ dataset }: HTMLElement): TreeRow => ({
  // as-reason: rows only ever write a TreeRow kind into data-tree-row.
  kind: dataset.treeRow as TreeRow['kind'],
  id: String(dataset.treeId),
  parentId: dataset.treeParent ?? null,
});
