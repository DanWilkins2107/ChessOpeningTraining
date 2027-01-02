import { PlayProgress } from '../../../../../../../../shared/PlayProgress/PlayProgress';

type TestProgressProps = { linesDone: number; total: number };

export function TestProgress({ linesDone, total }: TestProgressProps) {
  return (
    <PlayProgress
      tone="ink"
      heading="Daily test"
      count={
        linesDone < total
          ? `Line ${linesDone + 1} of ${total}`
          : `${total} of ${total} done`
      }
      bar={{ label: 'Lines done', done: linesDone, total }}
    />
  );
}
