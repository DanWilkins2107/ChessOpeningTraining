import { useMoves } from './shared/useMoves/useMoves';
import { fetchMovesVersion } from './elements/fetchMovesVersion/fetchMovesVersion';
import { useSaveMoves } from './elements/useSaveMoves/useSaveMoves';
import { MoveTreeEditor } from './elements/MoveTreeEditor/MoveTreeEditor';
import { MoveTreeLoading } from '../../../../shared/MoveTreeLoading/MoveTreeLoading';
import type { Side } from '../../../../../../shared/Side/Side';

type SavedMoveTreeEditorProps = {
  id: string;
  name: string;
  side: Side;
  refetch: () => Promise<unknown>;
};

export function SavedMoveTreeEditor({
  id,
  name,
  side,
  refetch,
}: SavedMoveTreeEditorProps) {
  const saved = useMoves(id);
  const save = useSaveMoves(id);
  if (saved === undefined) return <MoveTreeLoading />;

  return (
    <MoveTreeEditor
      title={{ id, name, refetch }}
      side={side}
      saved={saved}
      save={save}
      fetchVersion={() => fetchMovesVersion(id)}
    />
  );
}
