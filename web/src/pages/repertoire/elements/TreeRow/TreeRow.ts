// A row of the repertoire tree, read off its data-tree-* attributes. An empty
// folder's placeholder row carries the folder's id. top_level stands in for the
// top level's move trees when it has none.
export type TreeRow = {
  kind: 'folder' | 'move_tree' | 'empty_folder' | 'top_level';
  id: string;
  parentId: string | null;
};
