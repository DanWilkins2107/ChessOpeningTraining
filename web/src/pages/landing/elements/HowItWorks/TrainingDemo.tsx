import { useEffect, useMemo, useState } from 'react';
import { Board } from '../../../../elements/Board/Board';
import { LineFeedback } from '../../../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../../../shared/LineFeedback/LineFeedback';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { prefersReducedMotion } from '../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { Side } from '../../../../shared/Side/Side';
import { useInView } from './useInView';
import './TrainingDemo.css';

type Question = { reply: string; from: string; to: string; answer: string };
type Frame = LineFeedbackProps & {
  moves: string;
  ms: number;
  marks: string[];
  // Which question is on the board, and whether it has been answered.
  asked: number;
  answered: boolean;
};

const ITALIAN = 'e4 e5 Nf3 Nc6 Bc4';
const BISHOP: Question = { reply: 'Bc5', from: 'f8', to: 'c5', answer: 'c3' };
const KNIGHT: Question = { reply: 'Nf6', from: 'g8', to: 'f6', answer: 'd3' };
const QUIET: Question = { reply: 'Be7', from: 'f8', to: 'e7', answer: 'd4' };

// The first is missed, so it comes up three times and the others once each.
const QUESTIONS = [BISHOP, KNIGHT, BISHOP, QUIET, BISHOP];

const framesFor = (
  { reply, from, to, answer }: Question,
  asked: number,
): Frame[] => {
  const first = asked === 0;
  const again = !first && reply === BISHOP.reply;
  const line = `${ITALIAN} ${reply}`;
  const ask: Frame[] = [
    {
      moves: ITALIAN,
      tone: 'idle',
      text: 'We play your opponent',
      ms: first ? 1300 : 800,
      marks: [],
      asked,
      answered: false,
    },
    {
      moves: line,
      tone: 'idle',
      text: again
        ? `${reply} again. Your move`
        : `They play ${reply}. Your move`,
      ms: first ? 1900 : 1500,
      marks: [from, to],
      asked,
      answered: false,
    },
  ];
  if (!first)
    return [
      ...ask,
      {
        moves: `${line} ${answer}`,
        tone: 'right',
        text: `${answer} is correct`,
        ms: asked === QUESTIONS.length - 1 ? 3500 : 1500,
        marks: [answer],
        asked,
        answered: true,
      },
    ];
  return [
    ...ask,
    {
      moves: `${line} Nc3`,
      tone: 'wrong',
      text: 'Nc3 isn’t in your tree',
      ms: 1700,
      marks: ['c3'],
      asked,
      answered: true,
    },
    {
      moves: `${line} c3`,
      tone: 'revealed',
      text: 'You play c3 here. We’ll ask it more often',
      ms: 2600,
      marks: ['c3'],
      asked,
      answered: true,
    },
  ];
};

const FRAMES = QUESTIONS.flatMap(framesFor);

const squarePosition = (square: string) => ({
  left: `${(square.charCodeAt(0) - 97) * 12.5}%`,
  top: `${(8 - Number(square[1])) * 12.5}%`,
});

// Asks five questions on a loop. The one missed at the start keeps returning.
export function TrainingDemo() {
  const { ref, seen } = useInView<HTMLDivElement>();
  const [still] = useState(prefersReducedMotion);
  const [at, setAt] = useState(still ? FRAMES.length - 1 : 0);
  const frame = FRAMES[at];

  useEffect(() => {
    if (still || !seen) return;
    const timer = setTimeout(
      () => setAt((at + 1) % FRAMES.length),
      FRAMES[at].ms,
    );
    return () => clearTimeout(timer);
  }, [at, seen, still]);

  const position = useMemo(
    () => linePosition(frame.moves.split(' ')),
    [frame.moves],
  );
  const isAnswered = (i: number) =>
    i < frame.asked || (i === frame.asked && frame.answered);

  return (
    <div ref={ref} className="training-demo">
      {/* Only a picture of the board, so nothing in it takes focus. */}
      <div inert>
        <Board
          position={position}
          orientation={Side.White}
          animatePieces
          showMoveHints={false}
        >
          {frame.marks.map((square) => (
            <span
              key={square}
              className="training-mark"
              data-tone={frame.tone}
              style={squarePosition(square)}
            />
          ))}
        </Board>
      </div>
      <div aria-hidden="true">
        <LineFeedback tone={frame.tone} text={frame.text} />
        <div className="training-trail">
          <svg viewBox="0 0 500 36" preserveAspectRatio="none">
            <path d="M54 34 C70 0 230 0 246 34" data-shown={frame.asked >= 2} />
            <path
              d="M254 34 C270 0 430 0 446 34"
              data-shown={frame.asked >= 4}
            />
          </svg>
          <ol>
            {QUESTIONS.map(({ answer }, i) => (
              <li
                key={i}
                data-now={i === frame.asked}
                data-result={
                  isAnswered(i) ? (i === 0 ? 'missed' : 'right') : undefined
                }
                data-returns={answer === BISHOP.answer}
              >
                {i === frame.asked && !frame.answered && '?'}
                {isAnswered(i) && (
                  <span>
                    {answer} {i === 0 ? '✗' : '✓'}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
