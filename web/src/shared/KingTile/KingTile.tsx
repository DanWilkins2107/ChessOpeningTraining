import blackKing from '../pieces/bK.svg';
import whiteKing from '../pieces/wK.svg';
import { Side } from '../Side/Side';
import './KingTile.css';

export function KingTile({ side }: { side: Side }) {
  return (
    <span className="king-tile">
      <img src={side === Side.White ? whiteKing : blackKing} alt="" />
    </span>
  );
}
