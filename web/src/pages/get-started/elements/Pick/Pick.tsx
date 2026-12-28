import { Button } from '../../../../shared/Button/Button';
import { OPENINGS } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import type { RatingLevel } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

type PickProps = { level: RatingLevel; onNext: (treeId: string) => void };

// TODO 997968dd 2027-02-25: replace this bare step with a real choice of move trees.
export function Pick({ level, onNext }: PickProps) {
  const [suggestedTree] = OPENINGS.filter(({ levels }) =>
    levels.includes(level),
  );
  return (
    <>
      <h1>Pick your first move tree</h1>
      <Button disabled={false} onClick={() => onNext(suggestedTree.id)}>
        Next
      </Button>
    </>
  );
}
