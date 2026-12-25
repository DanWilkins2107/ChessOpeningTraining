import { MoveTreeEditor } from './elements/MoveTreeEditor/MoveTreeEditor';
import type { Side } from '../../../../../../shared/Side/Side';

type SavedMoveTreeEditorProps = {
  name: string;
  side: Side;
  startFen: string | null;
  folderId: string | null;
};

export function SavedMoveTreeEditor({
  name,
  side,
  startFen,
  folderId,
}: SavedMoveTreeEditorProps) {
  return (
    <MoveTreeEditor
      name={name}
      side={side}
      startFen={startFen}
      folderId={folderId}
    />
  );
}
