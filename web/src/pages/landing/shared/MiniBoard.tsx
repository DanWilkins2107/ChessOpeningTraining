import { PIECES } from '../../../shared/pieces/pieces.constants';
import { Side } from '../../../shared/Side/Side';
import { linePosition } from '../../../shared/linePosition/linePosition';

export function MiniBoard({ moves, side }: { moves: string[]; side: Side }) {
  const squares = linePosition(moves)
    .value.split(' ')[0]
    .replaceAll('/', '')
    .replace(/\d/g, (n) => ' '.repeat(Number(n)))
    .split('')
    .map((piece, i) => ({ piece, dark: (Math.floor(i / 8) + i) % 2 === 1 }));
  if (side === Side.Black) squares.reverse();

  return (
    <span className="mini-board" aria-hidden="true">
      {squares.map(({ piece, dark }, i) => (
        <span key={i} data-dark={dark}>
          {piece !== ' ' && <img src={PIECES[piece].image} alt="" />}
        </span>
      ))}
    </span>
  );
}
