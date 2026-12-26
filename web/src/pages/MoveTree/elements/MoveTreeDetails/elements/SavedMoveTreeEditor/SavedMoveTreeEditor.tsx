import { MoveTreeEditor } from './elements/MoveTreeEditor/MoveTreeEditor';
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
  return (
    <MoveTreeEditor
      id={id}
      name={name}
      side={side}
      startFen={startFen}
      refetch={refetch}
    />
  );
}
