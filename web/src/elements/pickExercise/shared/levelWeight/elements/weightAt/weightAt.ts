export const weightAt = (weights: number[], level: number): number =>
  weights[Math.min(level, weights.length - 1)];
