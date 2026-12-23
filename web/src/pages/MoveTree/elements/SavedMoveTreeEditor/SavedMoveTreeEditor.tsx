import { useMoves } from '../../../../elements/useMoves/useMoves';
import { useSaveMoves } from '../../../../elements/useSaveMoves/useSaveMoves';
import { MoveTreeEditor } from '../MoveTreeEditor/MoveTreeEditor';
import { MoveTreeLoading } from '../MoveTreeLoading/MoveTreeLoading';
import type { Side } from '../../../../shared/Side/Side';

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
  const save = useSaveMoves(moveTreeId);
  if (moves === undefined) return <MoveTreeLoading />;

  return <MoveTreeEditor name={name} side={side} moves={moves} save={save} />;
}
