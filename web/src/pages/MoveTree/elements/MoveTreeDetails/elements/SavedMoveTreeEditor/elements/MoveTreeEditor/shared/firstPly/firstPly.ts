export const firstPly = (startFen?: string) => {
  if (startFen === undefined) return 0;
  // Plies are counted from move 1, so a tree starting from a later position
  // starts at a later ply.
  const fields = startFen.split(' ');
  return (Number(fields[5]) - 1) * 2 + (fields[1] === 'b' ? 1 : 0);
};
