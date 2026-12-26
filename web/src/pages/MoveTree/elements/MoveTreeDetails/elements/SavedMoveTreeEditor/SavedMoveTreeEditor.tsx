import { useLocation } from 'react-router-dom';
import { z } from '../../../../../../z';
import { useMoves } from './shared/useMoves/useMoves';
import { useSaveMoves } from './elements/useSaveMoves/useSaveMoves';
import { MoveTreeEditor } from './elements/MoveTreeEditor/MoveTreeEditor';
import { MoveTreeLoading } from '../../../../shared/MoveTreeLoading/MoveTreeLoading';
import type { NewTreeState } from './shared/NewTreeState/NewTreeState';
import type { MoveTree } from '../../shared/MoveTree/MoveTree';

const newTreeStateSchema: z.ZodType<NewTreeState> = z.object({
  openAtLastMove: z.literal(true),
});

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
  const openAtLastMove = newTreeStateSchema.safeParse(
    useLocation().state,
  ).success;
  const saved = useMoves(id);
  const save = useSaveMoves(id);
  if (saved === undefined) return <MoveTreeLoading />;

  return (
    <MoveTreeEditor
      id={id}
      moveTree={moveTree}
      saved={saved}
      save={save}
      openAtLastMove={openAtLastMove}
      refetch={refetch}
    />
  );
}
