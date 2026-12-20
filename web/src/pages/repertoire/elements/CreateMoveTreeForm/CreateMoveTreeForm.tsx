import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../../../shared/Button/Button';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import { NameInput } from '../NameInput/NameInput';
import { NamingRow } from '../NamingRow/NamingRow';
import { PawnTile } from '../PawnTile/PawnTile';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import './CreateMoveTreeForm.css';

type Side = RepertoireMoveTree['side'];

const SIDES: { side: Side; label: string; pawn: string }[] = [
  { side: 'white', label: 'White', pawn: 'P' },
  { side: 'black', label: 'Black', pawn: 'p' },
];

export function CreateMoveTreeForm({
  folderId,
  onCreated,
  onCancel,
}: {
  folderId: string | null;
  onCreated: () => void;
  onCancel: () => void;
}) {
  const client = useQueryClient();
  const [name, setName] = useState('');
  const [side, setSide] = useState<Side>('white');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // PROTOTYPE: add to the cached repertoire instead of inserting.
    client.setQueryData(
      ['repertoire', 'proto'],
      (data: { move_trees: object[] }) => ({
        ...data,
        move_trees: [
          ...data.move_trees,
          { id: crypto.randomUUID(), name: name.trim(), side, folder_id: folderId },
        ],
      }),
    );
    onCreated();
  }

  return (
    <NamingRow onSubmit={submit}>
      <PawnTile side={side} />
      <NameInput
        label="Move tree name"
        value={name}
        onChange={setName}
        onCancel={onCancel}
      />
      <div className="create-move-tree-side" role="radiogroup" aria-label="Side">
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
      <Button disabled={name.trim() === ''}>Create</Button>
    </NamingRow>
  );
}
