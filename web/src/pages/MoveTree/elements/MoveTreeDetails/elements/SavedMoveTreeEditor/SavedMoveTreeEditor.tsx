import { useMoves } from './shared/useMoves/useMoves';
import { fetchMovesVersion } from './elements/fetchMovesVersion/fetchMovesVersion';
import { useSaveMoves } from './elements/useSaveMoves/useSaveMoves';
import { MoveTreeEditor } from './elements/MoveTreeEditor/MoveTreeEditor';
import { MoveTreeLoading } from '../../../../shared/MoveTreeLoading/MoveTreeLoading';
import type { MoveTree } from '../../shared/MoveTree/MoveTree';

type SavedMoveTreeEditorProps = {
  id: string;
  moveTree: MoveTree;
  refetch: () => Promise<unknown>;
};

export function SavedMoveTreeEditor({
  id,
  moveTree,
  refetch,
}: SavedMoveTreeEditorProps) {
  const saved = useMoves(id);
  const save = useSaveMoves(id);
  if (saved === undefined) return <MoveTreeLoading />;

  return (
    <MoveTreeEditor
      id={id}
      moveTree={moveTree}
      saved={saved}
      save={save}
      fetchVersion={() => fetchMovesVersion(id)}
      refetch={refetch}
    />
  );
}
