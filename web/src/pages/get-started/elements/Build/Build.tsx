import { Button } from '../../../../shared/Button/Button';
import type { ReadyMadeMoveTree } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

type BuildProps = { tree: ReadyMadeMoveTree; onNext: () => void };

// TODO 83ecb487 2027-02-25: replace this bare step with building the tree on a board.
export function Build({ tree, onNext }: BuildProps) {
  return (
    <>
      <h1>Build: {tree.name}</h1>
      <Button disabled={false} onClick={onNext}>
        Next
      </Button>
    </>
  );
}
