import { MAX_STEPS, ROUND_STEPS } from './axisTicks.constants';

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
