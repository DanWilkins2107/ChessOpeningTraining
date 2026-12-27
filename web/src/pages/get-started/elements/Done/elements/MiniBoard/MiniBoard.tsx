import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { PIECES } from '../../../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../../../shared/Side/Side';
import type { ReadyMadeMoveTree } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import './MiniBoard.css';

/** A picture of the position at the end of a tree's main line. */
export function MiniBoard({ tree }: { tree: ReadyMadeMoveTree }) {
  const squares = squaresOf(
    linePosition(mainLine(tree.moves), tree.startFen).value,
  );
  if (tree.side === Side.Black) squares.reverse();

  return (
    <div className="mini-board" aria-hidden="true">
      {squares.map(({ name, symbol, dark }) => (
        <span key={name} data-dark={dark}>
          {symbol in PIECES && <img src={PIECES[symbol].image} alt="" />}
        </span>
      ))}
    </div>
  );
}

const mainLine = ([first]: MoveNode[]): string[] =>
  first ? [first.san, ...mainLine(first.children)] : [];

// Reads a FEN's squares from a8 to h1.
const squaresOf = (fen: string) =>
  fen
    .split(' ')[0]
    .replace(/\d/g, (empty) => '.'.repeat(Number(empty)))
    .split('/')
    .flatMap((row, rank) =>
      [...row].map((symbol, file) => ({
        name: `${'abcdefgh'[file]}${8 - rank}`,
        symbol,
        dark: (rank + file) % 2 === 1,
      })),
    );
