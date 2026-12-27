import { Button } from '../../../../shared/Button/Button';
import type { RatingLevel } from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

type WelcomeProps = {
  level: RatingLevel | undefined;
  onNext: (level: RatingLevel) => void;
};

export function Welcome({ level = 'under_800', onNext }: WelcomeProps) {
  return (
    <>
      <h1>Let&rsquo;s create your first move tree</h1>
      <Button disabled={false} onClick={() => onNext(level)}>
        Next
      </Button>
    </>
  );
}
