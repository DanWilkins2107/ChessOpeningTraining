import { TreeBatch } from '../../../../shared/TreeBatch';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../../shared/Button/Button';
import type { ChosenMoveTreesState } from '../../../../shared/ChosenMoveTreesState/ChosenMoveTreesState';
import { MoveTreesCard } from '../../../../shared/MoveTreesCard/MoveTreesCard';
import type { MoveTreeSummary } from '../../../../shared/MoveTreeSummary/MoveTreeSummary';
import { TreeList } from '../../../../shared/TreeList/TreeList';
import { useSavedMoveTrees } from '../../../../shared/useSavedMoveTrees/useSavedMoveTrees';
import { TRAIN_SESSION_ROUTE_PATH } from '../../../train-session/router.constants';
import { TrainChooseHeader } from '../../shared/TrainChooseHeader/TrainChooseHeader';
import { FolderOption } from './elements/FolderOption/FolderOption';
import { NothingToTrain } from './elements/NothingToTrain/NothingToTrain';
import { toggleTrees } from './elements/toggleTrees/toggleTrees';
import { useLearnedPercents } from './elements/useLearnedPercents/useLearnedPercents';
import { usePrefetchLearnedPercents } from './elements/usePrefetchLearnedPercents/usePrefetchLearnedPercents';
import { TreeOption } from './shared/TreeOption/TreeOption';
import './TreeChooser.css';

export function TreeChooser() {
  // Before useSavedMoveTrees suspends, so every load runs in parallel.
  usePrefetchLearnedPercents();
  const { folders, move_trees } = useSavedMoveTrees();
  const learnedPercents = useLearnedPercents();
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

  function onToggle(moveTrees: MoveTreeSummary[]) {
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
      <MoveTreesCard>
        <TreeList>
          {folders
            .filter(({ parent_id }) => parent_id === null)
            .map((folder) => (
              <FolderOption
                key={folder.id}
                folder={folder}
                folders={folders}
                moveTrees={move_trees}
                learnedPercents={learnedPercents}
                chosen={chosen}
                onToggle={onToggle}
              />
            ))}
          <TreeBatch trees={move_trees
            .filter(({ folder_id }) => folder_id === null)}>{(moveTree) => (
              <TreeOption
                key={moveTree.id}
                moveTree={moveTree}
                learnedPercents={learnedPercents}
                chosen={chosen}
                onToggle={onToggle}
              />
            )}</TreeBatch>
        </TreeList>
      </MoveTreesCard>
      <div className="tree-chooser-start">
        <Button disabled={chosen.size === 0} onClick={startTraining}>
          Start training
        </Button>
      </div>
    </>
  );
}
