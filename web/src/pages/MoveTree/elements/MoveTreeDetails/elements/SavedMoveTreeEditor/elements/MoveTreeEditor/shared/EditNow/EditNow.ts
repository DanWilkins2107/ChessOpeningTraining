import type { EditorState } from '../EditorState/EditorState';
import type { SaveResult } from '../SaveResult/SaveResult';

export type EditNow = (
  update: (current: EditorState) => EditorState,
) => Promise<SaveResult>;
