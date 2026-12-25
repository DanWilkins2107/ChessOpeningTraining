import { MoveTreeEditor } from './elements/MoveTreeEditor/MoveTreeEditor';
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
  return <MoveTreeEditor id={id} name={name} side={side} refetch={refetch} />;
}
