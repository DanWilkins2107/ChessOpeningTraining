import { Side } from '../../../../../../shared/Side/Side';
import type { ReadyMadeMoveTree } from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { MiniBoard } from '../../../../shared/MiniBoard/MiniBoard';
import './TreeCard.css';

// Far enough in to tell one opening from another.
const OPENING_MOVES_SHOWN = 5;

type TreeCardProps = {
  kind: string;
  tree: ReadyMadeMoveTree;
  onPick: () => void;
};

export function TreeCard({ kind, tree, onPick }: TreeCardProps) {
  return (
    <button type="button" className="tree-card" onClick={onPick}>
      <span className="tree-card-board">
        <MiniBoard
          tree={tree}
          movesShown={tree.startFen ? 0 : OPENING_MOVES_SHOWN}
        />
      </span>
      <span className="tree-card-text">
        <span className="tree-card-kind">{kind}</span>
        <strong className="tree-card-name">{tree.name}</strong>
        <span className="tree-card-side">
          Play as {tree.side === Side.White ? 'White' : 'Black'}
        </span>
      </span>
    </button>
  );
}
