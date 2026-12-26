import { PIECES } from '../../shared/pieces/pieces.constants';
import { linePosition } from '../../shared/linePosition/linePosition';

// Stand-in for the real boards.
export function MiniBoard({ moves }: { moves: string }) {
  const squares = linePosition(moves.split(' '))
    .value.split(' ')[0]
    .replaceAll('/', '')
    .replace(/\d/g, (n) => ' '.repeat(Number(n)))
    .split('');
  return (
    <div className="mini-board" aria-hidden="true">
      {squares.map((piece, i) => (
        <span key={i} data-dark={(Math.floor(i / 8) + i) % 2 === 1}>
          {piece !== ' ' && <img src={PIECES[piece].image} alt="" />}
        </span>
      ))}
    </div>
  );
}
