import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Button } from '../../../shared/Button/Button';
import { CreateForm, Editor, HomeWithTree, Train, Trees, plies } from './parts';
import type { Tree } from './parts';

// A: a checklist on Home that follows the user into each real page.
export function Checklist() {
  const [page, setPage] = useState<'home' | 'editor' | 'train'>('home');
  const [tree, setTree] = useState<Tree>();
  const [trained, setTrained] = useState(false);
  const [hidden, setHidden] = useState(false);
  const ready = tree !== undefined && plies(tree.moves) >= 3;

  if (page === 'editor' && tree)
    return (
      <div className="guide-stack">
        <div className="guide-strip">
          <Ring done={ready ? 2 : 1} />
          <p className="guide-strip-text">
            <strong>{ready ? 'Ready to train' : 'Add your moves'}</strong>
            <span>
              {ready
                ? 'Keep adding moves, or try what you have.'
                : 'Play your move on the board, then the reply you expect.'}
            </span>
          </p>
          <div className="guide-strip-actions">
            <button className="guide-link" onClick={() => setPage('home')}>
              Finish later
            </button>
            <Button disabled={!ready} onClick={() => setPage('train')}>
              Train it
            </Button>
          </div>
        </div>
        <Editor tree={tree} onMoves={(moves) => setTree({ ...tree, moves })} />
      </div>
    );

  if (page === 'train' && tree)
    return (
      <Train
        tree={tree}
        done={
          <Button
            disabled={false}
            onClick={() => {
              setTrained(true);
              setPage('home');
            }}
          >
            Back to Home
          </Button>
        }
      />
    );

  const builtSteps = ready ? 2 : Number(tree !== undefined);
  const step = trained ? 3 : builtSteps;
  const card = (
    <section className="guide-checklist">
      <header className="guide-checklist-head">
        <Ring done={step} />
        <div>
          <h2>{trained ? "You're all set" : 'Get started'}</h2>
          <p>
            {trained
              ? 'Add more moves whenever you like. The daily test picks from them.'
              : 'Build an opening, then learn it by heart.'}
          </p>
        </div>
        {trained && (
          <Button
            disabled={false}
            variant="secondary"
            onClick={() => setHidden(true)}
          >
            Hide
          </Button>
        )}
      </header>
      <ol>
        <Step n={1} at={step} title="Create a move tree">
          <p>One opening, played as one colour. Try “Italian Game”.</p>
          <CreateForm
            onCreate={(created) => {
              setTree(created);
              setPage('editor');
            }}
          />
        </Step>
        <Step n={2} at={step} title="Add your moves">
          <p>Play them on the board, with the replies you expect.</p>
          <Button disabled={false} onClick={() => setPage('editor')}>
            Open move tree
          </Button>
        </Step>
        <Step n={3} at={step} title="Train it">
          <p>Play your moves back from memory.</p>
          <Button disabled={false} onClick={() => setPage('train')}>
            Start training
          </Button>
        </Step>
      </ol>
    </section>
  );

  if (trained && tree)
    return <HomeWithTree tree={tree} top={hidden ? undefined : card} />;
  return (
    <div className="repertoire-page">
      {card}
      {tree && <Trees tree={tree} />}
    </div>
  );
}

function Step({
  n,
  at,
  title,
  children,
}: {
  n: number;
  at: number;
  title: string;
  children: ReactNode;
}) {
  const done = at >= n;
  const current = at === n - 1;
  return (
    <li className="guide-step" data-done={done} data-current={current}>
      <span className="guide-step-mark">{done ? '✓' : n}</span>
      <div className="guide-step-body">
        <h3>{title}</h3>
        {current && children}
      </div>
    </li>
  );
}

function Ring({ done }: { done: number }) {
  return (
    <span
      className="guide-ring"
      style={{ '--done': `${(done / 3) * 100}%` } as CSSProperties}
    >
      <span>{done}/3</span>
    </span>
  );
}
