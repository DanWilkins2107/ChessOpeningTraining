import { Button } from '../../../../shared/Button/Button';
import type { RatingLevel } from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

type WelcomeProps = {
  level: RatingLevel | undefined;
  onNext: (level: RatingLevel) => void;
};

// TODO ce2c08fd 2027-02-25: replace this bare step, and its default level, with the real rating question.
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
