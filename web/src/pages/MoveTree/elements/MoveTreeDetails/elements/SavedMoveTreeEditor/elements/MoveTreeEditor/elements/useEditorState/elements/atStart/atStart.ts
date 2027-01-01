import type { EditorState } from '../../../../shared/EditorState/EditorState';

export const atStart = (tree: EditorState['tree']): EditorState => ({
  tree,
  path: [],
  ply: 0,
});
