import { MoveTreeNotFound } from '../MoveTreeNotFound/MoveTreeNotFound';
import { SavedMoveTreeEditor } from '../SavedMoveTreeEditor/SavedMoveTreeEditor';
import { useMoveTree } from '../useMoveTree/useMoveTree';

export function MoveTreeDetails({ moveTreeId }: { moveTreeId: string }) {
  const moveTree = useMoveTree(moveTreeId);
  if (moveTree === null) return <MoveTreeNotFound />;

  return (
    <SavedMoveTreeEditor
      moveTreeId={moveTreeId}
      name={moveTree.name}
      side={moveTree.side}
    />
  );
}
