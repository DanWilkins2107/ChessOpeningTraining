import { PIECES } from '../../../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../../../shared/Side/Side';
import './PawnTile.css';

export function PawnTile({
  side,
  large = false,
  bare = false,
}: {
  side: Side;
  large?: boolean;
  bare?: boolean;
}) {
  const pawn = PIECES[side === Side.White ? 'P' : 'p'];
  const className = [
    'pawn-tile',
    large && 'pawn-tile-large',
    bare && 'pawn-tile-bare',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <span className={className}>
      <img className="pawn-tile-icon" src={pawn.image} alt={pawn.name} />
    </span>
  );
}
