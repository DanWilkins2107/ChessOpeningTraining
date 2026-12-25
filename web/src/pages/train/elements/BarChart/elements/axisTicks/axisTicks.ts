const MAX_STEPS = 4;
const ROUND_STEPS = [1, 2, 2.5, 5, 10];

// Whole, round numbers from 0 up to at least max, in at most 4 steps.
export function axisTicks(max: number) {
  const smallest = Math.max(max / MAX_STEPS, 1);
  const power = 10 ** Math.floor(Math.log10(smallest));
  const step = Math.min(
    ...ROUND_STEPS.map((round) => round * power).filter(
      (round) => round >= smallest && Number.isInteger(round),
    ),
  );
  const steps = Math.max(Math.ceil(max / step), 1);
  return Array.from({ length: steps + 1 }, (_, i) => i * step);
}
