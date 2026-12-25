import { useMoves } from './shared/useMoves/useMoves';
import { MoveTreeEditor } from './elements/MoveTreeEditor/MoveTreeEditor';
import { MoveTreeLoading } from '../../../../shared/MoveTreeLoading/MoveTreeLoading';
import type { Side } from '../../../../../../shared/Side/Side';

type SavedMoveTreeEditorProps = {
  moveTreeId: string;
  name: string;
  side: Side;
};

export function SavedMoveTreeEditor({
  moveTreeId,
  name,
  side,
}: SavedMoveTreeEditorProps) {
  const moves = useMoves(moveTreeId);
  if (moves === undefined) return <MoveTreeLoading />;

  // TODO eda2ad16 2027-02-20: save edits. For now they're lost on leaving.
  return <MoveTreeEditor name={name} side={side} moves={moves} />;
}
