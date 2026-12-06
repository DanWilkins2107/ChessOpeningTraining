import { MoveTreeNotFound } from '../MoveTreeNotFound/MoveTreeNotFound';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';
import { useMoveTree } from '../useMoveTree/useMoveTree';

export function MoveTreeDetails({ moveTreeId }: { moveTreeId: string }) {
  return useMoveTree(moveTreeId) === null ? (
    <MoveTreeNotFound />
  ) : (
    <MoveTreePanel />
  );
}
