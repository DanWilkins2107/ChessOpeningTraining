import type { Side } from '../Side/Side';
import { PawnTile } from '../PawnTile/PawnTile';
import './MoveTreeName.css';

export function MoveTreeName({ name, side }: { name: string; side: Side }) {
  return (
    <>
      <PawnTile side={side} />
      <span className="move-tree-name" title={name}>
        {name}
      </span>
    </>
  );
}
