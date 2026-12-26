import type { EngineLine } from '../../shared/EngineLine/EngineLine';

export function arrowMoves(lines: EngineLine[], hoveredLine?: number) {
  const hovered = lines.filter((_, index) => index === hoveredLine);
  return (hovered.length > 0 ? hovered : lines).map(({ moves }) => moves[0]);
}
