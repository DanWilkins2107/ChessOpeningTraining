import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../../shared/Button/Button';
import type { ChosenMoveTreesState } from '../../../../shared/ChosenMoveTreesState/ChosenMoveTreesState';
import { RepertoireCard } from '../../../../shared/RepertoireCard/RepertoireCard';
import type { RepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { TreeList } from '../../../../shared/TreeList/TreeList';
import { useRepertoire } from '../../../../shared/useRepertoire/useRepertoire';
import { TRAIN_SESSION_ROUTE_PATH } from '../../../train-session/router.constants';
import { TrainChooseHeader } from '../../shared/TrainChooseHeader/TrainChooseHeader';
import { FolderOption } from './elements/FolderOption/FolderOption';
import { NothingToTrain } from './elements/NothingToTrain/NothingToTrain';
import { toggleTrees } from './elements/toggleTrees/toggleTrees';
import { TreeOption } from './shared/TreeOption/TreeOption';
import './TreeChooser.css';

export function TreeChooser() {
  const { folders, move_trees } = useRepertoire();
  const navigate = useNavigate();
  const [ticked, setTicked] = useState<ReadonlySet<string>>(new Set());

  if (move_trees.length === 0) {
    return (
      <>
        <TrainChooseHeader />
        <NothingToTrain />
      </>
    );
  }

  // A ticked tree may since have been deleted, e.g. in another tab.
  const chosenMoveTreeIds = move_trees
    .map(({ id }) => id)
    .filter((id) => ticked.has(id));
  const chosen = new Set(chosenMoveTreeIds);

  function onToggle(moveTrees: RepertoireMoveTree[]) {
    setTicked(toggleTrees(chosen, moveTrees));
  }

  function startTraining() {
    const state: ChosenMoveTreesState = { chosenMoveTreeIds };
    void navigate(TRAIN_SESSION_ROUTE_PATH, { state });
  }

  return (
    <>
      <TrainChooseHeader>
        <Button
          variant="secondary"
          disabled={false}
          onClick={() => onToggle(move_trees)}
        >
          {chosen.size === move_trees.length ? 'Clear all' : 'Select all'}
        </Button>
      </TrainChooseHeader>
      <RepertoireCard>
        <TreeList>
          {folders
            .filter(({ parent_id }) => parent_id === null)
            .map((folder) => (
              <FolderOption
                key={folder.id}
                folder={folder}
                folders={folders}
                moveTrees={move_trees}
                chosen={chosen}
                onToggle={onToggle}
              />
            ))}
          {move_trees
            .filter(({ folder_id }) => folder_id === null)
            .map((moveTree) => (
              <TreeOption
                key={moveTree.id}
                moveTree={moveTree}
                chosen={chosen}
                onToggle={onToggle}
              />
            ))}
        </TreeList>
      </RepertoireCard>
      <div className="tree-chooser-start">
        <Button disabled={chosen.size === 0} onClick={startTraining}>
          Start training
        </Button>
      </div>
    </>
  );
}
