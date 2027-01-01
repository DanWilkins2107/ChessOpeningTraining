import type { ChosenMoveTree } from '../../../../shared/ChosenMoveTree/ChosenMoveTree.ts';
import { combineMoves } from './elements/combineMoves/combineMoves.ts';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode.ts';
import type { Side } from '../../../../shared/Side/Side.ts';

export const combineSide = (trees: ChosenMoveTree[], side: Side): MoveNode[] =>
  combineMoves(
    trees.filter((tree) => tree.side === side).map((tree) => tree.moves),
  );
