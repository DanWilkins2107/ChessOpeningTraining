import { BoardLoading } from '../../../../shared/BoardLoading/BoardLoading';
import { PlayLayout } from '../../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../../shared/PlayProgress/PlayProgress';

export function DailyTestLoading() {
  return (
    <PlayLayout
      progress={
        <PlayProgress tone="ink" heading="Daily test" count="Loading…" />
      }
      board={<BoardLoading />}
      prompt={null}
    />
  );
}
