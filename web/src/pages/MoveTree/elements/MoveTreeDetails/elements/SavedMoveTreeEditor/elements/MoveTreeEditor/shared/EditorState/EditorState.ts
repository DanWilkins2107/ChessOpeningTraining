import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';

export type EditorState = { tree: MoveNode[]; path: string[]; ply: number };
