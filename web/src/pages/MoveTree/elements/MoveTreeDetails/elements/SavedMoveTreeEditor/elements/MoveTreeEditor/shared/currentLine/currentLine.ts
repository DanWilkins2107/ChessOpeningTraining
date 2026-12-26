import type { EditorState } from '../EditorState/EditorState';

export const currentLine = ({ path, ply }: Pick<EditorState, 'path' | 'ply'>) =>
  path.slice(0, ply);
