import { EmptyPlay } from '../../../../../../shared/EmptyPlay/EmptyPlay';
import { PlayProgress } from '../../../../../../shared/PlayProgress/PlayProgress';

export function NothingToTest() {
  return (
    <EmptyPlay
      progress={
        <PlayProgress tone="ink" heading="Daily test" count="No lines yet" />
      }
      heading="Nothing to test yet"
      detail="Add some moves to a move tree, then come back for your daily test."
    />
  );
}
