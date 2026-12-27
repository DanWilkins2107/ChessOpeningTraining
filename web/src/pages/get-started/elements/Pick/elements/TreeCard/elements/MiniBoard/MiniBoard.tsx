import { Chess } from 'chess.ts';
import { linePosition } from '../../../../../../../../shared/linePosition/linePosition';
import { mapMovesToLineArray } from '../../../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import { PIECES } from '../../../../../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../../../../../shared/Side/Side';
import type { ReadyMadeMoveTree } from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import './MiniBoard.css';

// Far enough in to tell one opening from another.
const OPENING_MOVES_SHOWN = 5;

const shownFen = ({ startFen, moves }: ReadyMadeMoveTree) =>
  startFen ??
  linePosition(mapMovesToLineArray(moves)[0].slice(0, OPENING_MOVES_SHOWN))
    .value;

const isDark = (index: number) => (Math.floor(index / 8) + index) % 2 === 1;

export function MiniBoard({ tree }: { tree: ReadyMadeMoveTree }) {
  const squares = new Chess(shownFen(tree)).board().flat();
  if (tree.side === Side.Black) squares.reverse();
  return (
    <span className="mini-board" aria-hidden="true">
      {squares.map((piece, index) => (
        <span key={index} data-dark={isDark(index)}>
          {piece && (
            <img
              src={
                PIECES[
                  piece.color === 'w' ? piece.type.toUpperCase() : piece.type
                ].image
              }
              alt=""
            />
          )}
        </span>
      ))}
    </span>
  );
}
