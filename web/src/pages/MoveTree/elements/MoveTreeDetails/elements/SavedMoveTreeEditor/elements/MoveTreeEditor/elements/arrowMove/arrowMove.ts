import type { EngineLine } from '../../shared/EngineLine/EngineLine';

// The first move of the hovered line, or of the best line.
export function arrowMove(lines: EngineLine[], hoveredLine = 0) {
  const line = lines[hoveredLine] ?? lines[0];
  return line?.moves[0];
}
