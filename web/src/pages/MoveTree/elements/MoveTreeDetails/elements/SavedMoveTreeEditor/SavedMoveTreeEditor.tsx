import { useMoves } from './shared/useMoves/useMoves';
import { useSaveMoves } from './elements/useSaveMoves/useSaveMoves';
import { MoveTreeEditor } from './elements/MoveTreeEditor/MoveTreeEditor';
import { MoveTreeLoading } from '../../../../shared/MoveTreeLoading/MoveTreeLoading';
import type { Side } from '../../../../../../shared/Side/Side';

type SavedMoveTreeEditorProps = {
  id: string;
  name: string;
  side: Side;
  startFen?: string;
  refetch: () => Promise<unknown>;
};

export function SavedMoveTreeEditor({
  id,
  name,
  side,
  startFen,
  refetch,
}: SavedMoveTreeEditorProps) {
  const saved = useMoves(id);
  const save = useSaveMoves(id);
  if (saved === undefined) return <MoveTreeLoading />;

  return (
    <MoveTreeEditor
      title={{ id, name, refetch }}
      side={side}
      startFen={startFen}
      saved={saved}
      save={save}
    />
  );
}
