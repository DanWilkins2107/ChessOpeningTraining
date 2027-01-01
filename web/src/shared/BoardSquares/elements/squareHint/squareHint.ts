export function squareHint(
  square: string,
  occupied: boolean,
  selected?: string,
  targets?: string[],
) {
  if (square === selected) return 'selected';
  if (!targets?.includes(square)) return 'none';
  return occupied ? 'capture' : 'target';
}
