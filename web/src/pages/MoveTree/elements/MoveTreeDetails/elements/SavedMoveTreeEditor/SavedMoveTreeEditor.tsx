import { MoveTreeEditor } from './elements/MoveTreeEditor/MoveTreeEditor';
import type { Side } from '../../../../../../shared/Side/Side';

type SavedMoveTreeEditorProps = {
  id: string;
  name: string;
  side: Side;
  startFen: string | null;
  folderId: string | null;
  refetch: () => Promise<unknown>;
};

export function SavedMoveTreeEditor({
  id,
  name,
  side,
  startFen,
  folderId,
  refetch,
}: SavedMoveTreeEditorProps) {
  return (
    <MoveTreeEditor
      id={id}
      name={name}
      side={side}
      startFen={startFen}
      folderId={folderId}
      refetch={refetch}
    />
  );
}
