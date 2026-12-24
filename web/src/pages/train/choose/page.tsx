import { useId, useState } from 'react';
import type { CSSProperties } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../../../shared/Button/Button';
import { FolderReveal } from '../../repertoire/elements/RepertoireList/elements/RepertoireTree/elements/FolderItem/elements/FolderReveal/FolderReveal';
import { FolderToggle } from '../../repertoire/elements/RepertoireList/elements/RepertoireTree/elements/FolderItem/elements/FolderToggle/FolderToggle';
import type { RepertoireFolder } from '../../repertoire/elements/RepertoireList/shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../repertoire/elements/RepertoireList/shared/RepertoireMoveTree/RepertoireMoveTree';
import { PawnTile } from '../../repertoire/elements/RepertoireList/shared/PawnTile/PawnTile';
import { RepertoireCard } from '../../repertoire/shared/RepertoireCard/RepertoireCard';
import { TRAIN_SESSION_ROUTE_PATH } from '../router.constants';
import { STUB_FOLDERS, STUB_TREES } from './stubRepertoire.constants';
import '../../repertoire/elements/RepertoireList/elements/RepertoireTree/RepertoireTree.css';
import '../../repertoire/elements/RepertoireList/elements/RepertoireTree/elements/FolderItem/elements/FolderChildren/FolderChildren.css';
import '../../repertoire/elements/RepertoireList/elements/RepertoireTree/shared/MoveTreeItem/MoveTreeItem.css';
import './page.css';

// Prototype only: ?partial= picks how a part-chosen folder looks, ?title= the heading.
const TITLES: Record<string, string> = {
  select: 'Select training content',
  choose: 'Choose what to train',
  pick: 'Pick your openings',
};

function treesUnder(folderId: string): RepertoireMoveTree[] {
  return [
    ...STUB_TREES.filter(({ folder_id }) => folder_id === folderId),
    ...STUB_FOLDERS.filter(({ parent_id }) => parent_id === folderId).flatMap(
      ({ id }) => treesUnder(id),
    ),
  ];
}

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
  folder: { id: folderId, name },
  chosen,
  onToggle,
}: Choice & { folder: RepertoireFolder }) {
  const [expanded, setExpanded] = useState(false);
  const childrenId = useId();
  const trees = treesUnder(folderId);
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
          {count > 0 && !all && (
            <span className="choose-count">
              {count} of {trees.length}
            </span>
          )}
          <input
            type="checkbox"
            className="choose-tick"
            aria-label={`All of ${name}`}
            checked={all}
            style={{ '--share': count / trees.length } as CSSProperties}
            ref={(input) => {
              if (input) input.indeterminate = count > 0 && !all;
            }}
            onChange={() => onToggle(trees)}
          />
        </label>
      </div>
      <FolderReveal open={expanded}>
        <ul id={childrenId} className="folder-children">
          {STUB_FOLDERS.filter(({ parent_id }) => parent_id === folderId).map(
            (folder) => (
              <FolderRow
                key={folder.id}
                folder={folder}
                chosen={chosen}
                onToggle={onToggle}
              />
            ),
          )}
          {trees
            .filter(({ folder_id }) => folder_id === folderId)
            .map((tree) => (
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
  const [params] = useSearchParams();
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
    <div
      className="choose-page"
      data-partial={params.get('partial') ?? 'count'}
    >
      <header className="choose-header">
        <h1>{TITLES[params.get('title') ?? 'select']}</h1>
        <Button
          variant="secondary"
          disabled={false}
          onClick={() => onToggle(STUB_TREES)}
        >
          {everything ? 'Clear all' : 'Select all'}
        </Button>
      </header>
      <RepertoireCard>
        <ul className="repertoire-tree">
          {STUB_FOLDERS.filter(({ parent_id }) => parent_id === null).map(
            (folder) => (
              <FolderRow
                key={folder.id}
                folder={folder}
                chosen={chosen}
                onToggle={onToggle}
              />
            ),
          )}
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
