import { PlayProgress } from '../../../../../../shared/PlayProgress/PlayProgress';

export function TrainingProgress({ trained }: { trained: number }) {
  return (
    <PlayProgress
      tone="accent"
      heading="Training"
      count={`${trained} ${trained === 1 ? 'move' : 'moves'} trained`}
    />
  );
}
