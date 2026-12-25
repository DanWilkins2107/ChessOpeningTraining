import type { MoveNode } from '../../../../../../../../../../../../../../shared/MoveNode/MoveNode';

// A tree holding only this line.
export const lineMoves = (line: string[]): MoveNode[] =>
  line.reduceRight<MoveNode[]>((children, san) => [{ san, children }], []);
