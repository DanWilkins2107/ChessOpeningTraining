import { Board } from '../../../../elements/Board/Board';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { Side } from '../../../../shared/Side/Side';
import { useInView } from '../../shared/useInView/useInView';
import { GrowingTree } from './elements/GrowingTree/GrowingTree';
import { useGrowth } from './elements/useGrowth/useGrowth';
import { EXAMPLE_MOVES } from './shared/exampleMoves/exampleMoves.constants';
import './MoveTreeSection.css';

export function MoveTreeSection() {
  const { ref, seen } = useInView<HTMLDivElement>();
  const { movesInTree, lineIndexes, finished } = useGrowth(seen);

  return (
    <section className="move-tree-section">
      <div className="move-tree-section-text">
        <h2>Build your move tree</h2>
        <p>
          Save moves you want to remember in move trees by playing them on a
          board. Add your answer to each reply, and the tree branches as you go.
        </p>
      </div>
      {/* Only a picture of the board, so nothing in it takes focus. */}
      <div ref={ref} className="move-tree-section-board" inert>
        <Board
          position={linePosition(lineIndexes.map((i) => EXAMPLE_MOVES[i].san))}
          orientation={Side.White}
          animatePieces
          showMoveHints={false}
        />
      </div>
      <div className="move-tree-section-tree">
        <GrowingTree
          movesInTree={movesInTree}
          lineIndexes={lineIndexes}
          finished={finished}
        />
      </div>
    </section>
  );
}
