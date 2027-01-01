export const firstPly = (startFen?: string | null) => {
  if (!startFen) return 0;
  const fields = startFen.split(' ');
  return (Number(fields[5]) - 1) * 2 + (fields[1] === 'b' ? 1 : 0);
};
