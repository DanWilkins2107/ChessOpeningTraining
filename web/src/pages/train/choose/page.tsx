import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PIECES } from '../../../shared/pieces/pieces.constants';
import { Side } from '../../../shared/Side/Side';
import {
  TRAIN_ROUTE_PATH,
  TRAIN_SESSION_ROUTE_PATH,
} from '../router.constants';
import {
  STUB_FOLDERS,
  STUB_TREES,
  type TrainableTree,
} from './stubRepertoire.constants';
import './page.css';

const PRESETS = [
  { label: 'All', trees: STUB_TREES },
  {
    label: 'White',
    trees: STUB_TREES.filter(({ side }) => side === Side.White),
  },
  {
    label: 'Black',
    trees: STUB_TREES.filter(({ side }) => side === Side.Black),
  },
];

const pawn = (side: Side) => PIECES[side === Side.White ? 'P' : 'p'].image;

const confidenceText = ({ confidence }: TrainableTree) =>
  confidence === null ? 'New' : `${confidence}%`;

function Tick({ some = false }: { some?: boolean }) {
  return (
    <span className="choose-tick" aria-hidden="true">
      <svg viewBox="0 0 16 16">
        <path d={some ? 'M4 8h8' : 'M3.5 8.5l3 3 6-7'} />
      </svg>
    </span>
  );
}

export function ChooseTraining() {
  const [chosen, setChosen] = useState<ReadonlySet<string>>(new Set());

  const isChosen = ({ id }: TrainableTree) => chosen.has(id);

  function toggle(trees: TrainableTree[]) {
    const next = new Set(chosen);
    const all = trees.every(isChosen);
    for (const { id } of trees) {
      if (all) next.delete(id);
      else next.add(id);
    }
    setChosen(next);
  }

  const folderTile = (folder: string) => {
    const trees = STUB_TREES.filter((tree) => tree.folder === folder);
    const all = trees.every(isChosen);
    const some = trees.some(isChosen);
    const state = all ? 'choose-on' : some ? 'choose-some' : '';
    return (
      <li
        key={folder}
        className={`choose-tile choose-folder ${state} ${trees.length > 2 ? 'choose-tall' : ''}`}
      >
        <button
          type="button"
          className="choose-hit"
          aria-pressed={all ? true : some ? 'mixed' : false}
          onClick={() => toggle(trees)}
        >
          <span className="choose-name">{folder}</span>
          <Tick some={some && !all} />
        </button>
        <ul className="choose-chips">
          {trees.map((tree) => (
            <li key={tree.id}>
              <button
                type="button"
                className="choose-chip"
                aria-pressed={isChosen(tree)}
                onClick={() => toggle([tree])}
              >
                <img src={pawn(tree.side)} alt={tree.side} />
                <span className="choose-chip-name">{tree.name}</span>
                <span className="choose-confidence">
                  {confidenceText(tree)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </li>
    );
  };

  const treeTile = (tree: TrainableTree) => (
    <li
      key={tree.id}
      className={`choose-tile ${isChosen(tree) ? 'choose-on' : ''}`}
    >
      <button
        type="button"
        className="choose-hit choose-tree"
        aria-pressed={isChosen(tree)}
        onClick={() => toggle([tree])}
      >
        <img className="choose-pawn" src={pawn(tree.side)} alt={tree.side} />
        <Tick />
        <span className="choose-name">{tree.name}</span>
        <span className="choose-confidence">{confidenceText(tree)}</span>
      </button>
    </li>
  );

  return (
    <div className="choose-page">
      <header className="choose-header">
        <Link
          to={TRAIN_ROUTE_PATH}
          className="choose-back"
          aria-label="Back to training"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M10 3L5 8l5 5" />
          </svg>
        </Link>
        <h1>What to train</h1>
        <div className="choose-presets" role="group" aria-label="Choose">
          {PRESETS.map(({ label, trees }) => (
            <button
              key={label}
              type="button"
              aria-pressed={
                trees.length === chosen.size && trees.every(isChosen)
              }
              onClick={() => setChosen(new Set(trees.map(({ id }) => id)))}
            >
              {label}
            </button>
          ))}
        </div>
      </header>
      <ul className="choose-grid">
        {STUB_FOLDERS.map(folderTile)}
        {STUB_TREES.filter(({ folder }) => folder === null).map(treeTile)}
      </ul>
      <div className="choose-bar">
        <p aria-live="polite">
          {chosen.size === 0 ? 'Nothing chosen' : `${chosen.size} chosen`}
        </p>
        {chosen.size > 0 && (
          <button
            type="button"
            className="choose-clear"
            onClick={() => setChosen(new Set())}
          >
            Clear
          </button>
        )}
        {chosen.size === 0 ? (
          <button type="button" disabled className="choose-start">
            Start training
          </button>
        ) : (
          <Link
            to={TRAIN_SESSION_ROUTE_PATH}
            state={{ moveTreeIds: [...chosen] }}
            className="choose-start"
          >
            Start training
          </Link>
        )}
      </div>
    </div>
  );
}
