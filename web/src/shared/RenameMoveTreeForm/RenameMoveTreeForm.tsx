import { PawnTile } from '../PawnTile/PawnTile';
import { RenameForm } from '../RenameForm/RenameForm';
import type { Side } from '../Side/Side';
import './RenameMoveTreeForm.css';

type RenameMoveTreeFormProps = {
  id: string;
  name: string;
  // Given for a repertoire row, which shows its pawn on a tinted background.
  side?: Side;
  onRenamed: () => Promise<unknown>;
  onClose: () => void;
};

export function RenameMoveTreeForm({
  id,
  name,
  side,
  onRenamed,
  onClose,
}: RenameMoveTreeFormProps) {
  return (
    <RenameForm
      table="move_trees"
      id={id}
      name={name}
      plain={!side}
      onRenamed={onRenamed}
      onClose={onClose}
    >
      {side && (
        <span className="rename-form-tile">
          <PawnTile side={side} />
        </span>
      )}
    </RenameForm>
  );
}
