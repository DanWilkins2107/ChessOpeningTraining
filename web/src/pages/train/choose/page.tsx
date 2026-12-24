import { useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../shared/Button/Button';
import { FolderReveal } from '../../repertoire/elements/RepertoireList/elements/FolderItem/elements/FolderReveal/FolderReveal';
import { FolderToggle } from '../../repertoire/elements/RepertoireList/elements/FolderItem/elements/FolderToggle/FolderToggle';
import type { RepertoireMoveTree } from '../../repertoire/elements/RepertoireList/shared/RepertoireMoveTree/RepertoireMoveTree';
import { PawnTile } from '../../repertoire/shared/PawnTile/PawnTile';
import { RepertoireCard } from '../../repertoire/shared/RepertoireCard/RepertoireCard';
import { TRAIN_SESSION_ROUTE_PATH } from '../router.constants';
import { STUB_FOLDERS, STUB_TREES } from './stubRepertoire.constants';
import '../../repertoire/elements/RepertoireList/RepertoireList.css';
import '../../repertoire/elements/RepertoireList/elements/FolderItem/elements/FolderChildren/FolderChildren.css';
import '../../repertoire/elements/RepertoireList/shared/MoveTreeItem/MoveTreeItem.css';
import './page.css';

type Choice = {
  chosen: ReadonlySet<string>;
  onToggle: (trees: RepertoireMoveTree[]) => void;
};

function TreeRow({
  tree,
  chosen,
  onToggle,
}: Choice & { tree: RepertoireMoveTree }) {
  return (
    <li>
      <label className="move-tree-item choose-tree">
        <PawnTile side={tree.side} />
        <span className="move-tree-item-name">{tree.name}</span>
        <input
          type="checkbox"
          className="choose-tick"
          checked={chosen.has(tree.id)}
          onChange={() => onToggle([tree])}
        />
      </label>
    </li>
  );
}

function FolderRow({
  name,
  trees,
  chosen,
  onToggle,
}: Choice & { name: string; trees: RepertoireMoveTree[] }) {
  const [expanded, setExpanded] = useState(false);
  const childrenId = useId();
  const count = trees.filter(({ id }) => chosen.has(id)).length;
  const all = count === trees.length;
  return (
    <li>
      <div className="choose-folder">
        <FolderToggle
          name={name}
          expanded={expanded}
          controls={childrenId}
          onToggle={() => setExpanded(!expanded)}
        />
        <label className="choose-folder-tick">
          <input
            type="checkbox"
            className="choose-tick"
            aria-label={`All of ${name}`}
            checked={all}
            ref={(input) => {
              if (input) input.indeterminate = count > 0 && !all;
            }}
            onChange={() => onToggle(trees)}
          />
        </label>
      </div>
      <FolderReveal open={expanded}>
        <ul id={childrenId} className="folder-children">
          {trees.map((tree) => (
            <TreeRow
              key={tree.id}
              tree={tree}
              chosen={chosen}
              onToggle={onToggle}
            />
          ))}
        </ul>
      </FolderReveal>
    </li>
  );
}

export function ChooseTraining() {
  const navigate = useNavigate();
  const [chosen, setChosen] = useState<ReadonlySet<string>>(new Set());
  const everything = chosen.size === STUB_TREES.length;

  // Ticks them all, or unticks them if they all were.
  function onToggle(trees: RepertoireMoveTree[]) {
    const next = new Set(chosen);
    const all = trees.every(({ id }) => chosen.has(id));
    for (const { id } of trees) {
      if (all) next.delete(id);
      else next.add(id);
    }
    setChosen(next);
  }

  return (
    <div className="choose-page">
      <header className="choose-header">
        <h1>What to train</h1>
        <Button
          variant="secondary"
          disabled={false}
          onClick={() => onToggle(STUB_TREES)}
        >
          {everything ? 'Clear all' : 'Select all'}
        </Button>
      </header>
      <RepertoireCard>
        <ul className="repertoire-list">
          {STUB_FOLDERS.map(({ id, name }) => (
            <FolderRow
              key={id}
              name={name}
              trees={STUB_TREES.filter(({ folder_id }) => folder_id === id)}
              chosen={chosen}
              onToggle={onToggle}
            />
          ))}
          {STUB_TREES.filter(({ folder_id }) => folder_id === null).map(
            (tree) => (
              <TreeRow
                key={tree.id}
                tree={tree}
                chosen={chosen}
                onToggle={onToggle}
              />
            ),
          )}
        </ul>
      </RepertoireCard>
      <div className="choose-start">
        <Button
          disabled={chosen.size === 0}
          onClick={() =>
            void navigate(TRAIN_SESSION_ROUTE_PATH, {
              state: { moveTreeIds: [...chosen] },
            })
          }
        >
          Start training
        </Button>
      </div>
    </div>
  );
}
