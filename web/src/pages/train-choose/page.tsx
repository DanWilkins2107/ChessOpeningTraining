import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../shared/Button/Button';
import { RepertoireCard } from '../../shared/RepertoireCard/RepertoireCard';
import type { RepertoireMoveTree } from '../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { TreeList } from '../../shared/TreeList/TreeList';
import { TRAIN_SESSION_ROUTE_PATH } from '../train-session/router.constants';
import { FolderOption } from './elements/FolderOption/FolderOption';
import {
  STUB_FOLDERS,
  STUB_MOVE_TREES,
} from './elements/stubRepertoire/stubRepertoire.constants';
import { toggleTrees } from './elements/toggleTrees/toggleTrees';
import { TreeOption } from './shared/TreeOption/TreeOption';
import './page.css';

export function TrainChoose() {
  const navigate = useNavigate();
  const [chosen, setChosen] = useState<ReadonlySet<string>>(new Set());

  function onToggle(moveTrees: RepertoireMoveTree[]) {
    setChosen(toggleTrees(chosen, moveTrees));
  }

  return (
    <div className="train-choose">
      <header className="train-choose-header">
        <h1>Select training content</h1>
        <Button
          variant="secondary"
          disabled={false}
          onClick={() => onToggle(STUB_MOVE_TREES)}
        >
          {chosen.size === STUB_MOVE_TREES.length ? 'Clear all' : 'Select all'}
        </Button>
      </header>
      <RepertoireCard>
        <TreeList>
          {STUB_FOLDERS.filter(({ parent_id }) => parent_id === null).map(
            (folder) => (
              <FolderOption
                key={folder.id}
                folder={folder}
                folders={STUB_FOLDERS}
                moveTrees={STUB_MOVE_TREES}
                chosen={chosen}
                onToggle={onToggle}
              />
            ),
          )}
          {STUB_MOVE_TREES.filter(({ folder_id }) => folder_id === null).map(
            (moveTree) => (
              <TreeOption
                key={moveTree.id}
                moveTree={moveTree}
                chosen={chosen}
                onToggle={onToggle}
              />
            ),
          )}
        </TreeList>
      </RepertoireCard>
      <div className="train-choose-start">
        <Button
          disabled={chosen.size === 0}
          onClick={() => void navigate(TRAIN_SESSION_ROUTE_PATH)}
        >
          Start training
        </Button>
      </div>
    </div>
  );
}
