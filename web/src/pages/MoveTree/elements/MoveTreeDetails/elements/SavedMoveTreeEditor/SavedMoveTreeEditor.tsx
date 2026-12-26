import { useMoves } from './shared/useMoves/useMoves';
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
  const moves = useMoves(id);
  if (moves === undefined) return <MoveTreeLoading />;

  // TODO eda2ad16 2027-02-20: save edits. For now they're lost on leaving.
  return (
    <MoveTreeEditor
      title={{ id, name, refetch }}
      side={side}
      startFen={startFen}
      moves={moves}
    />
  );
}
