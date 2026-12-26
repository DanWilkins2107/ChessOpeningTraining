import { useMoves } from './shared/useMoves/useMoves';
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
  const moves = useMoves(id);
  if (moves === undefined) return <MoveTreeLoading />;

  // TODO eda2ad16 2027-02-20: save edits. For now they're lost on leaving.
  return (
    <MoveTreeEditor
      id={id}
      name={name}
      side={side}
      moves={moves}
      refetch={refetch}
    />
  );
}
