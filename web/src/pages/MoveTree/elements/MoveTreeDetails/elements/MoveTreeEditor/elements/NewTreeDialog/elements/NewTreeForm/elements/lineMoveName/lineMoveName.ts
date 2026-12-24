// The line's last move with its number: "3. Bc4" or "3...Bc5".
export function lineMoveName(line: string[]): string {
  const isWhite = line.length % 2 === 1;
  return `${Math.ceil(line.length / 2)}${isWhite ? '. ' : '...'}${line.at(-1)}`;
}
