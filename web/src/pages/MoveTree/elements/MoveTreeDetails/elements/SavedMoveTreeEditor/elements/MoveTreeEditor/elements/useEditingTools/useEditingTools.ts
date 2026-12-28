import type { EditNow } from '../../shared/EditNow/EditNow';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { useCommentEditing } from './elements/useCommentEditing/useCommentEditing';
import { useNewTree } from './elements/useNewTree/useNewTree';

export function useEditingTools(
  state: EditorState,
  setState: SetEditorState,
  editNow: EditNow,
  locked: boolean,
) {
  const commentEditing = useCommentEditing(setState, locked);
  const newTree = useNewTree(state, editNow);

  return {
    ...commentEditing,
    ...newTree,
    // The new tree dialog has to stay to say how removing the line went.
    toolsHidden: locked && !newTree.newTreeDialog.open,
  };
}
