import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode.ts';

export function combineMoves(movesList: MoveNode[][]): MoveNode[] {
  const sans = new Set(movesList.flat().map((move) => move.san));
  return [...sans].map((san) => {
    const holding = movesList.flatMap((moves) =>
      moves.filter((move) => move.san === san),
    );
    return {
      san,
      children: combineMoves(holding.map((move) => move.children)),
    };
  });
}
