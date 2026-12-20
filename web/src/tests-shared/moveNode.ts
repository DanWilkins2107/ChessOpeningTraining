import type { ChosenMoveTree } from '../elements/ChosenMoveTree/ChosenMoveTree';
import type { MoveNode } from '../elements/MoveNode/MoveNode';
import { Side } from '../elements/Side/Side';

export const move = (san: string, ...children: MoveNode[]): MoveNode => ({
  san,
  children,
});

export const rated = (
  confidence: number,
  san: string,
  ...children: MoveNode[]
): MoveNode => ({ san, confidence, children });

export const chosenTree = (
  id: string,
  moves: MoveNode[],
  side: Side = Side.White,
): ChosenMoveTree => ({ id, side, moves });

export const leaves = (count: number) =>
  Array.from({ length: count }, (_, index) => move(`m${index}`));
