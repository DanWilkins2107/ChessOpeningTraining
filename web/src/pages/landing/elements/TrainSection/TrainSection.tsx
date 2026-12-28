import { Board } from '../../../../elements/Board/Board';
import { LineFeedback } from '../../../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../../../shared/LineFeedback/LineFeedback';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { Side } from '../../../../shared/Side/Side';
import { useInView } from '../../shared/useInView/useInView';
import { TrainingModes } from './elements/TrainingModes/TrainingModes';
import { useDemo } from './elements/useDemo/useDemo';
import { TRAINING_MODES } from './shared/trainingModes/trainingModes.constants';
import './TrainSection.css';

const ANSWER_FEEDBACK: Record<'right' | 'wrong', LineFeedbackProps> = {
  right: { tone: 'right', text: 'Correct' },
  wrong: { tone: 'wrong', text: 'Wrong move, try again' },
};

export function TrainSection() {
  const { ref, seen } = useInView<HTMLDivElement>();
  const { mode, note, frame, openMode } = useDemo(seen);
  const feedback: LineFeedbackProps = frame.answer
    ? ANSWER_FEEDBACK[frame.answer]
    : { tone: 'idle', text: TRAINING_MODES[mode].question };

  return (
    <section className="train-section">
      <div className="train-section-text">
        <h2>Train it</h2>
        <TrainingModes openIndex={mode} note={note} onOpen={openMode} />
      </div>
      {/* Only a picture of the board, so nothing in it takes focus. */}
      <div ref={ref} className="train-section-board" inert>
        <Board
          position={linePosition(frame.line.split(' '))}
          orientation={Side.White}
          animatePieces
          showMoveHints={false}
        />
        <LineFeedback tone={feedback.tone} text={feedback.text} />
      </div>
    </section>
  );
}
