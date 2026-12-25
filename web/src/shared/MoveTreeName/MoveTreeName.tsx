import type { Side } from '../Side/Side';
import { PawnTile } from '../PawnTile/PawnTile';
import './MoveTreeName.css';

// A move tree row's name, after a pawn for its side.
export function MoveTreeName({ name, side }: { name: string; side: Side }) {
  return (
    <>
      <PawnTile side={side} />
      <span className="move-tree-name">{name}</span>
    </>
  );
}
