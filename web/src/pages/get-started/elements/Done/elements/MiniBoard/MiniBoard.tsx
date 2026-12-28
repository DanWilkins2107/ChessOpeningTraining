import { FILES } from '../../../../../../shared/files/files.constants';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { readPlacement } from '../../../../../../shared/readPlacement/readPlacement';
import { Side } from '../../../../../../shared/Side/Side';
import type { ReadyMadeMoveTree } from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import './MiniBoard.css';

const RANKS = [8, 7, 6, 5, 4, 3, 2, 1];

const SQUARES = RANKS.flatMap((rank) =>
  FILES.map((file, fileIndex) => ({
    name: `${file}${rank}`,
    dark: (fileIndex + rank) % 2 === 1,
  })),
);

/** A picture of the position at the end of a tree's main line. */
export function MiniBoard({ tree }: { tree: ReadyMadeMoveTree }) {
  const placement = readPlacement(
    linePosition(mainLine(tree.moves), tree.startFen).value,
  );
  const squares = tree.side === Side.Black ? [...SQUARES].reverse() : SQUARES;

  return (
    <div className="mini-board" aria-hidden="true">
      {squares.map(({ name, dark }) => {
        const piece = placement.get(name);
        return (
          <span key={name} data-dark={dark}>
            {piece && <img src={piece.image} alt="" />}
          </span>
        );
      })}
    </div>
  );
}

const mainLine = ([first]: MoveNode[]): string[] =>
  first ? [first.san, ...mainLine(first.children)] : [];
