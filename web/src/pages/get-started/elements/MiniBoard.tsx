import { linePosition } from '../../../shared/linePosition/linePosition';
import { PIECES } from '../../../shared/pieces/pieces.constants';
import { Side } from '../../../shared/Side/Side';
import type { StarterTree } from './trees';

export function MiniBoard({ tree }: { tree: StarterTree }) {
  const moves = tree.startFen ? [] : tree.lines[0].slice(0, 5);
  const squares = linePosition(moves, tree.startFen)
    .value.split(' ')[0]
    .replaceAll('/', '')
    .replace(/\d/g, (n) => ' '.repeat(Number(n)))
    .split('')
    .map((piece, i) => ({ piece, dark: (Math.floor(i / 8) + i) % 2 === 1 }));
  if (tree.side === Side.Black) squares.reverse();
  return (
    <span className="gs-mini-board" aria-hidden="true">
      {squares.map(({ piece, dark }, i) => (
        <span key={i} data-dark={dark}>
          {piece !== ' ' && <img src={PIECES[piece].image} alt="" />}
        </span>
      ))}
    </span>
  );
}
