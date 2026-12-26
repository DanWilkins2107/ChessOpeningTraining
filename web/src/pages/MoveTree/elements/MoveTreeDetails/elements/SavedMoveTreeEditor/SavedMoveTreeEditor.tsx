import { MoveTreeEditor } from './elements/MoveTreeEditor/MoveTreeEditor';
import type { MoveTree } from '../../shared/MoveTree/MoveTree';

type SavedMoveTreeEditorProps = {
  id: string;
  moveTree: MoveTree;
  refetch: () => Promise<unknown>;
};

export function SavedMoveTreeEditor({
  id,
  moveTree,
  refetch,
}: SavedMoveTreeEditorProps) {
  return <MoveTreeEditor id={id} moveTree={moveTree} refetch={refetch} />;
}
