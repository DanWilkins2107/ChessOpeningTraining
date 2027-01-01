import { Board } from '../../../../elements/Board/Board';
import { PlayLayout } from '../../../../shared/PlayLayout/PlayLayout';
import type {
  RatingLevel,
  ReadyMadeMoveTree,
} from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { TWO_LINES_ONLY_LEVELS } from './Build.constants';
import { BuildPrompt } from './elements/BuildPrompt/BuildPrompt';
import { HintArrow } from './elements/HintArrow/HintArrow';
import { useWalkthrough } from './shared/useWalkthrough/useWalkthrough';
import './Build.css';

type BuildProps = {
  level: RatingLevel;
  tree: ReadyMadeMoveTree;
  onNext: () => void;
};

export function Build({ level, tree, onNext }: BuildProps) {
  const walkthrough = useWalkthrough(
    tree,
    TWO_LINES_ONLY_LEVELS.includes(level),
  );
  const { stage, position, nextMove, onMove } = walkthrough;
  return (
    <div className="build">
      <h1 className="build-title">Build your move tree</h1>
      <PlayLayout
        board={
          <Board
            position={position}
            orientation={tree.side}
            animatePieces
            showMoveHints
            onMove={onMove}
          >
            {stage === 'yours' && (
              <HintArrow
                fen={position.value}
                san={nextMove}
                orientation={tree.side}
              />
            )}
          </Board>
        }
        prompt={
          <BuildPrompt tree={tree} walkthrough={walkthrough} onNext={onNext} />
        }
      />
    </div>
  );
}
