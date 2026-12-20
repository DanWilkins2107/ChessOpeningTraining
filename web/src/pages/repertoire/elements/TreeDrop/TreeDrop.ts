// Where a dragged item would land: beside the target row, or into the target
// folder. parentId is the folder it lands in, null for the top level.
export type TreeDrop = {
  mode: 'before' | 'after' | 'into';
  targetId: string;
  parentId: string | null;
};
