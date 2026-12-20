import { useEffect, useRef, useState } from 'react';
import { PawnTile } from '../../../repertoire/elements/PawnTile/PawnTile';
import './NewTreeDialog.css';

// Prototype: folders are fake.
const FOLDERS = [
  'Repertoire (top level)',
  'Openings',
  'Openings / e4',
  'Gambits',
];

type Side = 'white' | 'black';

type NewTreeDialogProps = {
  treeName: string;
  side: Side;
  line: string[];
  movesAfter: number;
  moveLabel: string;
  onCancel: () => void;
  onCreate: (summary: string) => void;
};

const lineText = (line: string[]) =>
  line
    .map((san, i) => (i % 2 === 0 ? `${i / 2 + 1}. ${san}` : san))
    .join(' ');

export function NewTreeDialog({
  treeName,
  side: startSide,
  line,
  movesAfter,
  moveLabel,
  onCancel,
  onCreate,
}: NewTreeDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState(`${treeName}: ${moveLabel}`);
  const [side, setSide] = useState<Side>(startSide);
  const [folder, setFolder] = useState(FOLDERS[1]);
  const [withRest, setWithRest] = useState(movesAfter > 0);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="new-tree-dialog"
      aria-labelledby="new-tree-title"
      onCancel={onCancel}
      onClick={(event) => {
        if (event.target === ref.current) onCancel();
      }}
    >
      <form
        className="new-tree-form"
        onSubmit={(event) => {
          event.preventDefault();
          onCreate(`Created “${name}” in ${folder.split(' (')[0]}`);
        }}
      >
        <h2 id="new-tree-title" className="new-tree-title">
          New move tree
        </h2>
        <p className="new-tree-line">
          Starts from <strong>{lineText(line)}</strong>
        </p>

        <label className="new-tree-field">
          <span className="new-tree-label">Name</span>
          <input
            className="new-tree-input"
            type="text"
            autoComplete="off"
            autoFocus
            maxLength={100}
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

        <div className="new-tree-row">
          <fieldset className="new-tree-field">
            <legend className="new-tree-label">Side</legend>
            <div className="new-tree-segmented">
              {(['white', 'black'] as const).map((value) => (
                <label
                  key={value}
                  className={
                    side === value
                      ? 'new-tree-segment new-tree-segment-on'
                      : 'new-tree-segment'
                  }
                >
                  <input
                    type="radio"
                    name="side"
                    value={value}
                    checked={side === value}
                    onChange={() => setSide(value)}
                  />
                  <PawnTile side={value} />
                  {value === 'white' ? 'White' : 'Black'}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="new-tree-field new-tree-folder">
            <span className="new-tree-label">Folder</span>
            <select
              className="new-tree-input"
              value={folder}
              onChange={(event) => setFolder(event.target.value)}
            >
              {FOLDERS.map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </label>
        </div>

        <fieldset className="new-tree-field">
          <legend className="new-tree-label">Moves</legend>
          <label className="new-tree-choice">
            <input
              type="radio"
              name="moves"
              checked={withRest}
              disabled={movesAfter === 0}
              onChange={() => setWithRest(true)}
            />
            <span>
              The line and everything after it
              <span className="new-tree-muted">
                {' '}
                · {movesAfter} move{movesAfter === 1 ? '' : 's'} after
              </span>
            </span>
          </label>
          <label className="new-tree-choice">
            <input
              type="radio"
              name="moves"
              checked={!withRest}
              onChange={() => setWithRest(false)}
            />
            <span>Just the line up to {moveLabel}</span>
          </label>
        </fieldset>

        <p className="new-tree-muted new-tree-note">
          {treeName} stays as it is. The new tree is a copy.
        </p>

        <div className="new-tree-actions">
          <button type="button" className="new-tree-cancel" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="new-tree-create">
            Create tree
          </button>
        </div>
      </form>
    </dialog>
  );
}
