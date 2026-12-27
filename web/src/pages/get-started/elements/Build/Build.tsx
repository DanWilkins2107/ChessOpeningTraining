import { Button } from '../../../../shared/Button/Button';
import type { ReadyMadeMoveTree } from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

type BuildProps = { tree: ReadyMadeMoveTree; onNext: () => void };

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
