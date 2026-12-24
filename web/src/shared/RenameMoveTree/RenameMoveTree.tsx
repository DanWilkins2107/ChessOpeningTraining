import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../supabase';
import { Button } from '../Button/Button';
import { ErrorMessage } from '../ErrorMessage/ErrorMessage';
import { NameInput } from '../../pages/repertoire/elements/RepertoireList/shared/CreateItemForm/shared/NameInput/NameInput';
import { PawnTile } from '../../pages/repertoire/elements/RepertoireList/shared/PawnTile/PawnTile';
import type { Side } from '../Side/Side';
import './RenameMoveTree.css';

export function RenameButton({
  name,
  onClick,
}: {
  name: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="rename-button"
      aria-label={`Rename ${name}`}
      title="Rename"
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19z" />
        <path d="M14.5 6l3.5 3.5" />
      </svg>
    </button>
  );
}

// Outside the component, so it runs on opening only, not every render.
function selectName(form: HTMLFormElement | null) {
  form?.querySelector('input')?.select();
}

type RenameMoveTreeProps = {
  id: string;
  name: string;
  side?: Side;
  onClose: () => void;
};

export function RenameMoveTree({
  id,
  name: current,
  side,
  onClose,
}: RenameMoveTreeProps) {
  const [name, setName] = useState(current);
  const queryClient = useQueryClient();
  const { mutate, isPending, isError } = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from('move_trees')
        .update({ name: name.trim() })
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries();
      onClose();
    },
  });

  return (
    <form
      className={side ? 'rename-form rename-form-row' : 'rename-form'}
      ref={selectName}
      onSubmit={(event) => {
        event.preventDefault();
        if (name.trim() === current) onClose();
        else mutate();
      }}
    >
      <div className="rename-form-fields">
        {side && <PawnTile side={side} />}
        <NameInput
          label="Move tree name"
          value={name}
          onChange={setName}
          onCancel={onClose}
        />
        <Button disabled={isPending || name.trim() === ''}>Save</Button>
        <button
          type="button"
          className="rename-button"
          aria-label="Cancel rename"
          title="Cancel"
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      {isError && (
        <ErrorMessage>Couldn't rename your move tree, try again</ErrorMessage>
      )}
    </form>
  );
}
