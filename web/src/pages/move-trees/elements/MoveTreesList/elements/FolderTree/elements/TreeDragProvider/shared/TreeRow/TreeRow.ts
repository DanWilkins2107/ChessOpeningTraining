export type TreeRow = {
  kind: 'folder' | 'move_tree' | 'empty_folder' | 'top_level';
  id: string;
  parentId: string | null;
};
