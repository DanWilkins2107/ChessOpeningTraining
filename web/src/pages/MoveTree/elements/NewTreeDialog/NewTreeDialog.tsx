import { useEffect, useRef, useState } from 'react';
import { PawnTile } from '../../../repertoire/elements/PawnTile/PawnTile';
import './NewTreeDialog.css';

type Side = 'white' | 'black';

type NewTreeDialogProps = {
  treeName: string;
  side: Side;
  moveLabel: string;
  onCancel: () => void;
  onOpen: (name: string, side: Side) => void;
};

export function NewTreeDialog({
  treeName,
  side: startSide,
  moveLabel,
  onCancel,
  onOpen,
}: NewTreeDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState(`${treeName}: ${moveLabel}`);
  const [side, setSide] = useState<Side>(startSide);
  const [created, setCreated] = useState(false);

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
      {created ? (
        <div className="new-tree-form">
          <h2 id="new-tree-title" className="new-tree-title" aria-live="polite">
            Created {name}
          </h2>
          <div className="new-tree-actions">
            <button
              type="button"
              className="new-tree-cancel"
              onClick={onCancel}
            >
              Stay here
            </button>
            <button
              type="button"
              className="new-tree-create"
              autoFocus
              onClick={() => onOpen(name, side)}
            >
              Go to new tree
            </button>
          </div>
        </div>
      ) : (
        <form
          className="new-tree-form"
          onSubmit={(event) => {
            event.preventDefault();
            setCreated(true);
          }}
        >
          <h2 id="new-tree-title" className="new-tree-title">
            New move tree
          </h2>
          <p className="new-tree-line">
            Starts from <strong>{moveLabel}</strong>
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

          <div className="new-tree-actions">
            <button
              type="button"
              className="new-tree-cancel"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button type="submit" className="new-tree-create">
              Create tree
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
