import { BoardLoading } from '../../../../shared/BoardLoading/BoardLoading';
import { PlayLayout } from '../../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../../shared/PlayProgress/PlayProgress';

export function TrainSessionLoading() {
  return (
    <PlayLayout
      progress={
        <PlayProgress tone="accent" heading="Training" count="Loading…" />
      }
      board={<BoardLoading />}
      prompt={null}
    />
  );
}
