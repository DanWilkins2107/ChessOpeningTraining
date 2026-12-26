import type { MoveNode } from '../../../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { findMoveNode } from '../../../../../../../../../../../../../../../../../../shared/findMoveNode/findMoveNode';

export const lineMoves = (tree: MoveNode[], line: string[]): MoveNode[] =>
  line.reduceRight<MoveNode[]>((children, san, ply) => {
    const comment = findMoveNode(tree, line.slice(0, ply + 1))?.comment;
    return [comment ? { san, comment, children } : { san, children }];
  }, []);
