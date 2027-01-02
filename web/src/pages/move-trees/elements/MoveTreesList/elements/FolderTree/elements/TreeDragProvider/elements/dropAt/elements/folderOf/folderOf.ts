import type { TreeRow } from '../../../../shared/TreeRow/TreeRow';

export const folderOf = ({ kind, id }: TreeRow) =>
  kind === 'top_level' ? null : id;
