import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../shared/ErrorMessage/ErrorMessage';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import { PawnTile } from '../PawnTile/PawnTile';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import { useCreateMoveTree } from '../useCreateMoveTree/useCreateMoveTree';
import '../CreateFolderForm/CreateFolderForm.css';
import './CreateMoveTreeForm.css';

const NAME_MAX_LENGTH = 100;

type Side = RepertoireMoveTree['side'];

const SIDES: { side: Side; label: string; pawn: string }[] = [
  { side: 'white', label: 'White', pawn: 'P' },
  { side: 'black', label: 'Black', pawn: 'p' },
];

type CreateMoveTreeFormProps = {
  folderId: string | null;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
};

export function CreateMoveTreeForm({
  folderId,
  onCreated,
  onCancel,
}: CreateMoveTreeFormProps) {
  const [name, setName] = useState('');
  const [side, setSide] = useState<Side>('white');
  const { createMoveTree, pending, error } = useCreateMoveTree();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    createMoveTree(
      { folderId, name, side },
      {
        onSuccess: async () => {
          setName('');
          await onCreated();
        },
      },
    );
  }

  return (
    <form className="create-folder-form" onSubmit={submit}>
      <div className="create-folder-fields create-move-tree-fields">
        <PawnTile side={side} />
        <input
          className="create-folder-name"
          aria-label="Move tree name"
          type="text"
          autoComplete="off"
          autoFocus
          maxLength={NAME_MAX_LENGTH}
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') onCancel();
          }}
          required
        />
        <div
          className="create-move-tree-side"
          role="radiogroup"
          aria-label="Side"
        >
          {SIDES.map((option) => (
            <label
              key={option.side}
              className="create-move-tree-side-option"
              title={option.label}
            >
              <input
                type="radio"
                name="side"
                value={option.side}
                checked={side === option.side}
                aria-label={option.label}
                onChange={() => setSide(option.side)}
              />
              <img src={PIECES[option.pawn].image} alt="" />
            </label>
          ))}
        </div>
        <Button disabled={pending || name.trim() === ''}>Create</Button>
      </div>
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </form>
  );
}
