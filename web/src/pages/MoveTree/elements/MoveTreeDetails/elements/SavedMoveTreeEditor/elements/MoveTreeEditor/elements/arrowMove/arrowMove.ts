import type { EngineLine } from '../../shared/EngineLine/EngineLine';

export function arrowMove(lines: EngineLine[], hoveredLine = 0) {
  const line = lines[hoveredLine] ?? lines[0];
  return line?.moves[0];
}
