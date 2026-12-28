import { Side } from '../../../../../../shared/Side/Side';
import type { ReadyMadeMoveTree } from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import './TreeCard.css';

type TreeCardProps = {
  kind: string;
  tree: ReadyMadeMoveTree;
  onPick: () => void;
};

export function TreeCard({ kind, tree, onPick }: TreeCardProps) {
  return (
    <button type="button" className="tree-card" onClick={onPick}>
      {/* TODO 9dc2d7c0 2027-02-25: show the tree's board on the card. */}
      <span className="tree-card-kind">{kind}</span>
      <strong className="tree-card-name">{tree.name}</strong>
      <span className="tree-card-side">
        Play as {tree.side === Side.White ? 'White' : 'Black'}
      </span>
    </button>
  );
}
