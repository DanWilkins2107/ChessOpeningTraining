import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../shared/ErrorMessage/ErrorMessage';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import { PawnTile } from '../PawnTile/PawnTile';
import { useCreateMoveTree } from '../useCreateMoveTree/useCreateMoveTree';
import '../CreateFolderForm/CreateFolderForm.css';
import './CreateMoveTreeForm.css';

type Side = 'white' | 'black';

export function CreateMoveTreeForm({
  folderId,
  onCreated,
  onCancel,
}: {
  folderId: string | null;
  onCreated: () => void | Promise<void>;
  onCancel: () => void;
}) {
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
          placeholder="Name"
          type="text"
          autoComplete="off"
          autoFocus
          maxLength={100}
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
          {(['white', 'black'] as const).map((option) => (
            <label
              key={option}
              className="create-move-tree-side-option"
              title={option === 'white' ? 'White' : 'Black'}
            >
              <input
                type="radio"
                name="side"
                value={option}
                checked={side === option}
                aria-label={option === 'white' ? 'White' : 'Black'}
                onChange={() => setSide(option)}
              />
              <img src={PIECES[option === 'white' ? 'P' : 'p'].image} alt="" />
            </label>
          ))}
        </div>
        <Button disabled={pending || name.trim() === ''}>Create</Button>
      </div>
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </form>
  );
}
