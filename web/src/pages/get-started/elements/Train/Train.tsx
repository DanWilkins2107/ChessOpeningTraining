import { Button } from '../../../../shared/Button/Button';
import type { ReadyMadeMoveTree } from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

type TrainProps = { tree: ReadyMadeMoveTree; onNext: () => void };

export function Train({ tree, onNext }: TrainProps) {
  return (
    <>
      <h1>Train: {tree.name}</h1>
      <Button disabled={false} onClick={onNext}>
        Next
      </Button>
    </>
  );
}
