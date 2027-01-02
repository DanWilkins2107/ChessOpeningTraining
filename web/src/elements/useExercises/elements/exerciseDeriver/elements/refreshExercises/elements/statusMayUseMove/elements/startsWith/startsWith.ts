export const startsWith = (path: string[], start: string[]) =>
  start.every((san, index) => path[index] === san);
