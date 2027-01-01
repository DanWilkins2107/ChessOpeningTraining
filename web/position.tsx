import { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import './src/theme.css';
import { Button } from './src/shared/Button/Button';
import { Modal } from './src/shared/Modal/Modal';
import { MoveTreeMenu } from './src/shared/MoveTreeMenu/MoveTreeMenu';
import { STANDARD_FEN } from './src/pages/move-trees/elements/MoveTreesList/shared/CreateItemForm/elements/CreateMoveTreeForm/shared/standardFen/standardFen.constants';
import { StartPositionEditor } from './src/pages/move-trees/elements/MoveTreesList/shared/CreateItemForm/elements/CreateMoveTreeForm/elements/StartPositionEditor/StartPositionEditor';
import { StartPositionPicker } from './src/pages/move-trees/elements/MoveTreesList/shared/CreateItemForm/elements/CreateMoveTreeForm/elements/StartPositionPicker/StartPositionPicker';
import { StartPositionPreview } from './src/pages/move-trees/elements/MoveTreesList/shared/CreateItemForm/elements/CreateMoveTreeForm/elements/StartPositionPreview/StartPositionPreview';
import { useStartPosition } from './src/pages/move-trees/elements/MoveTreesList/shared/CreateItemForm/elements/CreateMoveTreeForm/elements/useStartPosition/useStartPosition';
import './position.css';

const name = 'Italian Game';
const lines = [
  '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5',
  '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6',
];

function EditPosition({ close }: { close: () => void }) {
  const p = useStartPosition();
  const dialog = useRef<HTMLDialogElement>(null);
  const [review, setReview] = useState(false);
  const setup = p.option === 'setup';
  return (
    <Modal ref={dialog} titleId="title" locked={false} wide onClose={close}>
      <div className="position-form">
        <div className="fields">
          <header>
            <p>{name}</p>
            <h2 id="title">
              {review ? 'These moves will be removed' : 'Edit start position'}
            </h2>
          </header>
          {review ? (
            <>
              <p>
                The new position breaks both lines at <strong>1. e4</strong>.
                Their comments will also be deleted.
              </p>
              <div className="lost">
                {lines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
              <p>This can’t be undone.</p>
            </>
          ) : (
            <>
              <StartPositionPicker
                option={p.option}
                fen={p.fen}
                fenError={p.problem}
                onOptionChange={p.pickOption}
                onFenChange={p.typeFen}
              />
              {setup && p.problem && <p role="alert">{p.problem}</p>}
            </>
          )}
        </div>
        <div className="position-board">
          {setup && !review ? (
            <StartPositionEditor
              side="white"
              fen={p.shownFen}
              onChange={p.setUp}
            />
          ) : (
            <StartPositionPreview side="white" fen={p.shownFen} />
          )}
        </div>
        <footer>
          {review ? (
            <>
              <Button
                disabled={false}
                variant="secondary"
                onClick={() => setReview(false)}
              >
                Back
              </Button>
              <Button disabled={false} variant="danger" onClick={close}>
                Remove and save
              </Button>
            </>
          ) : (
            <>
              <Button disabled={false} variant="secondary" onClick={close}>
                Cancel
              </Button>
              <Button
                disabled={
                  p.option === 'standard' ||
                  (setup && p.shownFen === STANDARD_FEN)
                }
                onClick={() => {
                  if (p.checkCanStart()) setReview(true);
                }}
              >
                Review changes
              </Button>
            </>
          )}
        </footer>
      </div>
    </Modal>
  );
}
function Preview() {
  const [open, setOpen] = useState(false);
  return (
    <main>
      <div className="tree">
        <div className="heading">
          <h2>{name}</h2>
          <MoveTreeMenu
            name={name}
            editJustClosed={false}
            startEdit={() => {}}
            editPosition={() => setOpen(true)}
          />
        </div>
        <StartPositionPreview side="white" fen={STANDARD_FEN} />
      </div>
      <aside>
        <h3>Moves</h3>
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </aside>
      {open && <EditPosition close={() => setOpen(false)} />}
    </main>
  );
}
createRoot(document.getElementById('root')!).render(<Preview />);
