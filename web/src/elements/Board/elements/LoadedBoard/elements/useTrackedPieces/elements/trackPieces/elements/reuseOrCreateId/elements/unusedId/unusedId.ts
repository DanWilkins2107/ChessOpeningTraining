export function unusedId(usedIds: Set<number>): number {
  let id = 0;
  while (usedIds.has(id)) id += 1;
  return id;
}
