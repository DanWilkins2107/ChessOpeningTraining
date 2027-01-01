export const startsWith = (path: string[], line: string[]) =>
  line.length <= path.length && line.every((san, i) => san === path[i]);
