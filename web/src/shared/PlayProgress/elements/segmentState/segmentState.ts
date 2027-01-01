export const segmentState = (index: number, done: number) => {
  if (index < done) return 'done';
  return index === done ? 'current' : 'upcoming';
};
