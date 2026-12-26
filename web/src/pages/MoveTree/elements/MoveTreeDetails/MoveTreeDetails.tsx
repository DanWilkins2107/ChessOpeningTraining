import { MoveTreeNotFound } from '../../shared/MoveTreeNotFound/MoveTreeNotFound';
import { SavedMoveTreeEditor } from './elements/SavedMoveTreeEditor/SavedMoveTreeEditor';
import { useMoveTree } from './elements/useMoveTree/useMoveTree';

export function MoveTreeDetails({ moveTreeId }: { moveTreeId: string }) {
  const { moveTree, refetch } = useMoveTree(moveTreeId);
  if (moveTree === null) return <MoveTreeNotFound />;

  return (
    <SavedMoveTreeEditor
      id={moveTreeId}
      name={moveTree.name}
      side={moveTree.side}
      startFen={moveTree.start_fen}
      folderId={moveTree.folder_id}
      refetch={refetch}
    />
  );
}
