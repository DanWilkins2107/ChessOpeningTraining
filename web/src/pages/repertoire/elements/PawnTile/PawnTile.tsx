import { PIECES } from '../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../elements/Side/Side';
import './PawnTile.css';

export function PawnTile({
  side,
  large = false,
}: {
  side: Side;
  large?: boolean;
}) {
  const pawn = PIECES[side === Side.White ? 'P' : 'p'];
  return (
    <span className={large ? 'pawn-tile pawn-tile-large' : 'pawn-tile'}>
      <img className="pawn-tile-icon" src={pawn.image} alt={pawn.name} />
    </span>
  );
}
