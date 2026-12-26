import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';

// `path` is the line last walked and `ply` how far along it the board is, so
// forward retraces the line after going back.
export type EditorState = { tree: MoveNode[]; path: string[]; ply: number };
