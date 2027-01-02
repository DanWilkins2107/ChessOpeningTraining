import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode';

/** The opposite of mapMovesToLineArray. */
export function treeOfLines(lines: string[][]): MoveNode[] {
  const linesWithMovesLeft = lines.filter((line) => line.length > 0);
  const sans = new Set(linesWithMovesLeft.map(([san]) => san));
  return [...sans].map((san) => ({
    san,
    children: treeOfLines(
      linesWithMovesLeft
        .filter((line) => line[0] === san)
        .map((line) => line.slice(1)),
    ),
  }));
}
