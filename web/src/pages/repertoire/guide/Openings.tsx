import { useEffect, useMemo, useState } from 'react';
import { Board } from '../../../elements/Board/Board';
import { Button } from '../../../shared/Button/Button';
import { PawnTile } from '../../../shared/PawnTile/PawnTile';
import { PlayLayout } from '../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../shared/PlayProgress/PlayProgress';
import { Side } from '../../../shared/Side/Side';
import { linePosition } from '../../../shared/linePosition/linePosition';
import { OPENINGS, treeOf } from './starterOpenings';
import type { Opening } from './starterOpenings';
import { CreateForm, Editor, HomeWithTree, Train } from './parts';
import type { Tree } from './parts';

const SIDES = [
  { side: Side.White, label: 'As White' },
  { side: Side.Black, label: 'As Black' },
];

// B: start from a ready-made opening, with building your own as the way out.
export function Openings() {
  const [side, setSide] = useState<Side>(Side.White);
  const [preview, setPreview] = useState<Opening>();
  const [building, setBuilding] = useState(false);
  const [tree, setTree] = useState<Tree>();
  const [page, setPage] = useState<'pick' | 'editor' | 'train' | 'home'>(
    'pick',
  );

  if (tree && page === 'home') return <HomeWithTree tree={tree} />;
  if (tree && page === 'train')
    return (
      <Train
        tree={tree}
        done={
          <Button disabled={false} onClick={() => setPage('home')}>
            Go to Home
          </Button>
        }
      />
    );
  if (tree && page === 'editor')
    return (
      <div className="guide-stack">
        <div className="guide-strip">
          <p className="guide-strip-text">
            <strong>
              {preview
                ? `${tree.name} is in your repertoire`
                : 'Play your moves on the board'}
            </strong>
            <span>
              {preview
                ? "It's yours now: change any move, or add your own."
                : 'Add the replies you expect too, then train it.'}
            </span>
          </p>
          <div className="guide-strip-actions">
            <Button
              disabled={tree.moves.length === 0}
              onClick={() => setPage('train')}
            >
              Train it
            </Button>
          </div>
        </div>
        <Editor tree={tree} onMoves={(moves) => setTree({ ...tree, moves })} />
      </div>
    );

  if (preview)
    return (
      <Preview
        opening={preview}
        onBack={() => setPreview(undefined)}
        onAdd={() => {
          setTree({
            name: preview.name,
            side: preview.side,
            moves: treeOf(preview.lines.map((line) => line.moves)),
          });
          setPage('editor');
        }}
      />
    );

  return (
    <div className="guide-stack">
      <header className="guide-pick-head">
        <div>
          <h1>Pick your first opening</h1>
          <p>Each comes with its main lines. You can change any move later.</p>
        </div>
        <div className="guide-sides" role="group" aria-label="Your side">
          {SIDES.map((option) => (
            <button
              key={option.side}
              aria-pressed={side === option.side}
              onClick={() => setSide(option.side)}
            >
              <PawnTile side={option.side} bare />
              {option.label}
            </button>
          ))}
        </div>
      </header>
      <ul className="guide-openings">
        {OPENINGS.filter((opening) => opening.side === side).map((opening) => (
          <li key={opening.name}>
            <button
              className="guide-opening"
              onClick={() => setPreview(opening)}
            >
              <span className="guide-opening-board" inert>
                <MiniBoard opening={opening} />
              </span>
              <span className="guide-opening-text">
                <strong>{opening.name}</strong>
                <span>{opening.idea}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <section className="guide-own">
        {building ? (
          <CreateForm
            onCancel={() => setBuilding(false)}
            onCreate={(created) => {
              setTree(created);
              setPage('editor');
            }}
          />
        ) : (
          <>
            <p>
              <strong>Already know what you play?</strong> Start with an empty
              board.
            </p>
            <Button
              disabled={false}
              variant="secondary"
              onClick={() => setBuilding(true)}
            >
              Build my own
            </Button>
          </>
        )}
      </section>
    </div>
  );
}

function MiniBoard({ opening }: { opening: Opening }) {
  const [position] = useState(() =>
    linePosition(opening.lines[0]!.moves.slice(0, 5)),
  );
  return (
    <Board
      position={position}
      orientation={opening.side}
      animatePieces={false}
      showMoveHints={false}
    />
  );
}

function Preview({
  opening,
  onBack,
  onAdd,
}: {
  opening: Opening;
  onBack: () => void;
  onAdd: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [ply, setPly] = useState(0);
  const moves = opening.lines[index]!.moves;
  const position = useMemo(
    () => linePosition(moves.slice(0, ply)),
    [moves, ply],
  );

  useEffect(() => {
    if (ply >= moves.length) return;
    const timer = setTimeout(() => setPly(ply + 1), 750);
    return () => clearTimeout(timer);
  }, [ply, moves]);

  return (
    <PlayLayout
      progress={
        <PlayProgress
          tone="accent"
          heading={opening.name}
          count={opening.side === Side.White ? 'As White' : 'As Black'}
        />
      }
      board={
        <Board
          position={position}
          orientation={opening.side}
          animatePieces
          showMoveHints={false}
        />
      }
      prompt={
        <>
          <p>{opening.idea}.</p>
          <ul className="guide-lines">
            {opening.lines.map((line, i) => (
              <li key={line.name}>
                <button
                  aria-pressed={i === index}
                  onClick={() => {
                    setIndex(i);
                    setPly(0);
                  }}
                >
                  <strong>{line.name}</strong>
                  <span>
                    {line.moves.map((san, m) => (
                      <span key={m} data-now={i === index && m === ply - 1}>
                        {m % 2 === 0 ? `${m / 2 + 1}. ` : ''}
                        {san}{' '}
                      </span>
                    ))}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="guide-actions">
            <Button disabled={false} onClick={onAdd}>
              Add to my repertoire
            </Button>
            <Button disabled={false} variant="secondary" onClick={onBack}>
              See other openings
            </Button>
          </div>
        </>
      }
    />
  );
}
