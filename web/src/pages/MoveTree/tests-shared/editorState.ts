import type { MoveNode } from '../../../shared/MoveNode/MoveNode';
import { move } from '../../../tests-shared/moveNode';
import type { EditorState } from '../elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/shared/EditorState/EditorState';
import type { SetEditorState } from '../elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/shared/SetEditorState/SetEditorState';

export const ITALIAN = [move('e4', move('e5', move('Nf3')), move('c5'))];

export const editorState = (
  tree: MoveNode[],
  path: string[],
  ply = path.length,
): EditorState => ({ tree, path, ply });

export function heldEditorState(state: EditorState) {
  const held = { state };
  const setState: SetEditorState = (update) => {
    held.state = update(held.state);
  };
  return { held, setState };
}
