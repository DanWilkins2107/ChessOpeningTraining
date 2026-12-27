import { useEffect, useMemo, useState } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { Side } from '../../../../../../shared/Side/Side';
import './MemoryDemo.css';

const QUESTIONS = [
  {
    name: 'Italian Game',
    side: Side.White,
    moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5'.split(' '),
    right: 'c3',
    wrong: 'h3',
  },
  {
    name: 'Caro-Kann',
    side: Side.Black,
    moves: 'e4 c6 d4 d5 e5'.split(' '),
    right: 'Bf5',
    wrong: 'e6',
  },
  {
    name: 'Queen’s Gambit',
    side: Side.White,
    moves: 'd4 d5 c4 e6 Nc3 Nf6'.split(' '),
    right: 'Bg5',
    wrong: 'e3',
  },
];

type Tone = 'ask' | 'right' | 'wrong';
type Step = { asked: number; tone: Tone; text: string; ms: number };

// The first question is missed, then comes back and is remembered.
const STEPS: Step[] = [
  { asked: 0, tone: 'ask', text: 'Your move', ms: 1500 },
  { asked: 0, tone: 'wrong', text: 'Missed. It’ll be back', ms: 1700 },
  { asked: 1, tone: 'ask', text: 'Your move', ms: 1500 },
  { asked: 1, tone: 'right', text: 'Remembered', ms: 1200 },
  { asked: 0, tone: 'ask', text: 'Missed last time', ms: 1700 },
  { asked: 0, tone: 'right', text: 'Got it this time', ms: 1700 },
  { asked: 2, tone: 'ask', text: 'Your move', ms: 1500 },
  { asked: 2, tone: 'right', text: 'Remembered', ms: 1200 },
];

// Where each question's card sits in the pile, per question asked: 0 is on top.
const PILES = [
  [0, 1, 2],
  [1, 0, 2],
  [0, 2, 1],
  [2, 1, 0],
];

function useStep() {
  const still = prefersReducedMotion();
  const [tick, setTick] = useState(still ? 5 : 0);
  const index = tick % STEPS.length;
  useEffect(() => {
    if (still) return;
    const timer = setTimeout(() => setTick(tick + 1), STEPS[index].ms);
    return () => clearTimeout(timer);
  }, [still, tick, index]);
  return { tick, index, step: STEPS[index] };
}

function QuestionBoard({ question, tone }: { question: number; tone: Tone }) {
  const { moves, side, right, wrong } = QUESTIONS[question];
  const position = useMemo(() => {
    const played = { ask: [], right: [right], wrong: [wrong] }[tone];
    return linePosition([...moves, ...played]);
  }, [moves, right, wrong, tone]);
  return (
    <Board
      position={position}
      orientation={side}
      animatePieces
      showMoveHints={false}
    />
  );
}

function Verdict({ step }: { step: Step }) {
  const mark = { ask: '?', right: '✓', wrong: '✕' }[step.tone];
  return (
    <div className="memory-verdict" data-tone={step.tone}>
      {mark} {step.text}
    </div>
  );
}

// One big board, straight on or lying at an angle.
export function MemoryBoard({ tilted }: { tilted: boolean }) {
  const { step } = useStep();
  return (
    // Decorative: screen readers and the tab key skip it.
    <div className="memory-board" data-tilted={tilted} inert>
      <div className="memory-board-surface">
        {/* A new board per question, so it fades in rather than reshuffling. */}
        <div key={step.asked} className="memory-board-question">
          <QuestionBoard question={step.asked} tone={step.tone} />
        </div>
      </div>
      <Verdict step={step} />
    </div>
  );
}

// A pile of positions: a missed one is tucked back in and returns to the top.
export function MemoryDeck() {
  const { tick, index, step } = useStep();
  const round = Math.floor(index / 2);
  const pile = PILES[round];
  const before = tick < 2 ? pile : PILES[(round + 3) % 4];
  return (
    <div className="memory-deck" inert>
      {QUESTIONS.map(({ name }, i) => {
        const onTop = pile[i] === 0;
        const tone = onTop ? step.tone : 'ask';
        return (
          <div
            key={name}
            className="memory-card"
            data-depth={pile[i]}
            data-tucked={before[i] === 0 && !onTop}
          >
            <QuestionBoard question={i} tone={tone} />
            <div className="memory-card-foot">
              <strong>{name}</strong>
              {onTop && <Verdict step={step} />}
            </div>
          </div>
        );
      })}
    </div>
  );
}
