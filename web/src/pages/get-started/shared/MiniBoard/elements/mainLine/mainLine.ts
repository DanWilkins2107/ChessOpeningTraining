import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';

export const mainLine = ([first]: MoveNode[]): string[] =>
  first ? [first.san, ...mainLine(first.children)] : [];
