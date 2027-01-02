export const segmentState = (index: number, doneCount: number) => {
  if (index < doneCount) return 'done';
  return index === doneCount ? 'current' : 'upcoming';
};
