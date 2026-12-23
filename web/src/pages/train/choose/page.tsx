import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Side } from '../../../shared/Side/Side';
import { FolderReveal } from '../../repertoire/elements/FolderReveal/FolderReveal';
import { FolderToggle } from '../../repertoire/elements/FolderToggle/FolderToggle';
import { PawnTile } from '../../repertoire/elements/PawnTile/PawnTile';
import { RepertoireCard } from '../../repertoire/elements/RepertoireCard/RepertoireCard';
import '../../repertoire/page.css';
import '../../repertoire/elements/HomeCard/HomeCard.css';
import '../../repertoire/elements/FolderChildren/FolderChildren.css';
import '../../repertoire/elements/RepertoireHeader/RepertoireHeader.css';
import '../../repertoire/elements/RepertoireList/RepertoireList.css';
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

const ids = (trees: TrainableTree[]) => trees.map((tree) => tree.id);

const onSide = (side: Side) =>
  ids(STUB_TREES.filter((tree) => tree.side === side));

const PRESETS = [
  { label: 'All', trees: ids(STUB_TREES) },
  { label: 'White', trees: onSide(Side.White) },
  { label: 'Black', trees: onSide(Side.Black) },
  { label: 'None', trees: [] },
];

function average(trees: TrainableTree[]) {
  const total = trees.reduce((sum, tree) => sum + (tree.confidence ?? 0), 0);
  return Math.round(total / trees.length);
}

function choiceText(trees: TrainableTree[]) {
  const count = trees.length;
  if (count === 0) return 'Choose at least one move tree';
  const all = count === STUB_TREES.length ? 'All ' : '';
  const noun = count === 1 ? 'move tree' : 'move trees';
  return `${all}${count} ${noun} · ${average(trees)}% confident`;
}

function Confidence({ percent }: { percent: number | null }) {
  if (percent === null) return <span className="train-new">New</span>;
  return (
    <span className="train-confidence" title={`${percent}% confident`}>
      <span className="train-confidence-bar">
        <span style={{ width: `${percent}%` }} />
      </span>
      {percent}%
    </span>
  );
}

function Check({
  name,
  checked,
  some = false,
  onChange,
}: {
  name: string;
  checked: boolean;
  some?: boolean;
  onChange: () => void;
}) {
  return (
    <input
      type="checkbox"
      className="train-check"
      aria-label={`Train ${name}`}
      checked={checked}
      ref={(input) => {
        if (input) input.indeterminate = some && !checked;
      }}
      onChange={onChange}
    />
  );
}

export function ChooseTraining() {
  const [chosen, setChosen] = useState(() => new Set(ids(STUB_TREES)));
  const [open, setOpen] = useState<string | null>(null);
  const chosenTrees = STUB_TREES.filter((tree) => chosen.has(tree.id));

  function toggle(trees: TrainableTree[]) {
    const next = new Set(chosen);
    const all = trees.every((tree) => chosen.has(tree.id));
    for (const { id } of trees) {
      if (all) next.delete(id);
      else next.add(id);
    }
    setChosen(next);
  }

  const treeRow = (tree: TrainableTree) => (
    <li key={tree.id}>
      <label className="train-row train-tree">
        <Check
          name={tree.name}
          checked={chosen.has(tree.id)}
          onChange={() => toggle([tree])}
        />
        <PawnTile side={tree.side} />
        <span className="train-name">{tree.name}</span>
        <Confidence percent={tree.confidence} />
      </label>
    </li>
  );

  const folderRow = (folder: string) => {
    const trees = STUB_TREES.filter((tree) => tree.folder === folder);
    return (
      <li key={folder}>
        <div className="train-row">
          <Check
            name={folder}
            checked={trees.every((tree) => chosen.has(tree.id))}
            some={trees.some((tree) => chosen.has(tree.id))}
            onChange={() => toggle(trees)}
          />
          <FolderToggle
            name={folder}
            expanded={open === folder}
            controls={`train-${folder}`}
            onToggle={() => setOpen(open === folder ? null : folder)}
          />
          <Confidence percent={average(trees)} />
        </div>
        <FolderReveal open={open === folder}>
          <ul id={`train-${folder}`} className="folder-children train-children">
            {trees.map(treeRow)}
          </ul>
        </FolderReveal>
      </li>
    );
  };

  return (
    <div className="repertoire-page">
      <Link to={TRAIN_ROUTE_PATH} className="train-back">
        ← Training
      </Link>
      <section className="repertoire">
        <header className="repertoire-header train-header">
          <h1 className="repertoire-header-title">What to train</h1>
          <div className="train-presets" role="group" aria-label="Choose">
            {PRESETS.map(({ label, trees }) => (
              <button
                key={label}
                type="button"
                aria-pressed={
                  trees.length === chosen.size &&
                  trees.every((id) => chosen.has(id))
                }
                onClick={() => setChosen(new Set(trees))}
              >
                {label}
              </button>
            ))}
          </div>
        </header>
        <RepertoireCard>
          <ul className="repertoire-list">
            {STUB_FOLDERS.map(folderRow)}
            {STUB_TREES.filter((tree) => tree.folder === null).map(treeRow)}
          </ul>
        </RepertoireCard>
      </section>
      <div className="train-start-bar">
        <p aria-live="polite">{choiceText(chosenTrees)}</p>
        {chosenTrees.length === 0 ? (
          <button type="button" disabled className="train-start">
            Start training
          </button>
        ) : (
          <Link
            to={TRAIN_SESSION_ROUTE_PATH}
            state={{ moveTreeIds: [...chosen] }}
            className="train-start"
          >
            Start training
          </Link>
        )}
      </div>
    </div>
  );
}
