import { Board } from '../../../../elements/Board/Board';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { Side } from '../../../../shared/Side/Side';
import { useInView } from '../../shared/useInView/useInView';
import { MoveMark } from './elements/MoveMark/MoveMark';
import { TrainingModes } from './elements/TrainingModes/TrainingModes';
import { useDemo } from './elements/useDemo/useDemo';
import './TrainSection.css';

export function TrainSection() {
  const { ref, seen } = useInView<HTMLDivElement>();
  const { mode, note, frame, openMode } = useDemo(seen);

  return (
    <section className="train-section">
      <div className="train-section-text">
        <h2>Train it</h2>
        <p>
          Three ways to practise your moves. The ones you miss come back more
          often.
        </p>
        <TrainingModes openIndex={mode} note={note} onOpen={openMode} />
      </div>
      {/* Only a picture of the board, so nothing in it takes focus. */}
      <div ref={ref} className="train-section-board" inert>
        <Board
          position={linePosition(frame.line.split(' '))}
          orientation={Side.White}
          animatePieces
          showMoveHints={false}
        >
          {frame.rightSquares?.map((square) => (
            <MoveMark key={`right ${square}`} square={square} correct />
          ))}
          {frame.wrongSquares?.map((square) => (
            <MoveMark key={`wrong ${square}`} square={square} correct={false} />
          ))}
        </Board>
      </div>
    </section>
  );
}
