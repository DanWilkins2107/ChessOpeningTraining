import type { ChosenMoveTree } from '../shared/ChosenMoveTree/ChosenMoveTree';
import type { MoveNode } from '../shared/MoveNode/MoveNode';
import { Side } from '../shared/Side/Side';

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

export const longLine = (plies: number) =>
  Array.from({ length: plies }).reduce<MoveNode[]>(
    (children) => [move('e4', ...children)],
    [],
  );
