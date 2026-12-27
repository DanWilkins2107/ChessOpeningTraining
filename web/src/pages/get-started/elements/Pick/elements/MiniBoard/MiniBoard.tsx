import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { PIECES } from '../../../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../../../shared/Side/Side';
import type { ReadyMadeMoveTree } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import './MiniBoard.css';

const OPENING_MOVES_SHOWN = 5;

const mainLine = ([first]: MoveNode[]): string[] =>
  first ? [first.san, ...mainLine(first.children)] : [];

export function MiniBoard({ tree }: { tree: ReadyMadeMoveTree }) {
  const moves = tree.startFen
    ? []
    : mainLine(tree.moves).slice(0, OPENING_MOVES_SHOWN);
  const squares = linePosition(moves, tree.startFen)
    .value.split(' ')[0]
    .replaceAll('/', '')
    .replace(/\d/g, (empty) => ' '.repeat(Number(empty)))
    .split('')
    .map((piece, i) => ({ piece, dark: (Math.floor(i / 8) + i) % 2 === 1 }));
  if (tree.side === Side.Black) squares.reverse();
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
