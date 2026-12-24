import { MoveTreeEditor } from './elements/MoveTreeEditor/MoveTreeEditor';
import { MoveTreeNotFound } from '../../shared/MoveTreeNotFound/MoveTreeNotFound';
import { useMoveTree } from './elements/useMoveTree/useMoveTree';

export function MoveTreeDetails({ moveTreeId }: { moveTreeId: string }) {
  const { moveTree, refetch } = useMoveTree(moveTreeId);
  if (moveTree === null) return <MoveTreeNotFound />;

  return (
    <MoveTreeEditor
      id={moveTreeId}
      name={moveTree.name}
      side={moveTree.side}
      refetch={refetch}
    />
  );
}
