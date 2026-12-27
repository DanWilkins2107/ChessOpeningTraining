import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { useCommentEditing } from './elements/useCommentEditing/useCommentEditing';
import { useNewTree } from './elements/useNewTree/useNewTree';

export function useEditingTools(
  state: EditorState,
  setState: SetEditorState,
  saveNow: () => Promise<boolean>,
  locked: boolean,
) {
  return {
    ...useCommentEditing(setState, locked),
    ...useNewTree(state, setState, saveNow),
  };
}
