export type TreeDrop = {
  mode: 'before' | 'after' | 'into';
  targetId: string;
  parentId: string | null;
};
