import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode';

/** The opposite of mapMovesToLineArray. */
export function treeOfLines(lines: string[][]): MoveNode[] {
  const started = lines.filter((line) => line.length > 0);
  const sans = new Set(started.map(([san]) => san));
  return [...sans].map((san) => ({
    san,
    children: treeOfLines(
      started.filter((line) => line[0] === san).map((line) => line.slice(1)),
    ),
  }));
}
