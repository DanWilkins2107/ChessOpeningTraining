import { useEffect, useMemo, useState } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { Side } from '../../../../../../shared/Side/Side';
import './MemoryDemo.css';

// Yours, then your opponent's, then yours. The board always faces you.
const CARDS = [
  {
    name: 'Italian Game',
    side: Side.White,
    asks: 'Your move',
    moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5'.split(' '),
    answer: 'c3',
  },
  {
    name: 'Caro-Kann',
    side: Side.Black,
    asks: 'Opponent’s move',
    moves: 'e4 c6 d4 d5'.split(' '),
    answer: 'e5',
  },
  {
    name: 'Queen’s Gambit',
    side: Side.White,
    asks: 'Your move',
    moves: 'd4 d5 c4 e6 Nc3 Nf6'.split(' '),
    answer: 'Bg5',
  },
];

const ASK_MS = 1700;
const ANSWERED_MS = 1500;

function CardBoard({
  card,
  answered,
}: {
  card: (typeof CARDS)[number];
  answered: boolean;
}) {
  const position = useMemo(
    () => linePosition(answered ? [...card.moves, card.answer] : card.moves),
    [card, answered],
  );
  return (
    <Board
      position={position}
      orientation={card.side}
      animatePieces
      showMoveHints={false}
    />
  );
}

// A pile of three positions. Each is answered, then goes to the back.
export function MemoryDeck() {
  const still = prefersReducedMotion();
  // Each card takes two ticks: asked, then answered.
  const [tick, setTick] = useState(still ? 1 : 0);
  const answered = tick % 2 === 1;
  useEffect(() => {
    if (still) return;
    const timer = setTimeout(
      () => setTick(tick + 1),
      answered ? ANSWERED_MS : ASK_MS,
    );
    return () => clearTimeout(timer);
  }, [still, tick, answered]);

  const turn = Math.floor(tick / 2);
  return (
    // Decorative: screen readers and the tab key skip it.
    <div className="memory-deck" inert>
      {CARDS.map((card, i) => {
        const depth = (i - (turn % 3) + 3) % 3;
        const done = depth === 0 && answered;
        const tucked = turn > 0 && depth === 2;
        return (
          <div
            key={card.name}
            className="memory-card"
            data-depth={depth}
            data-tucked={tucked}
          >
            {/* A card keeps its answer while it moves to the back. */}
            <CardBoard card={card} answered={done || tucked} />
            <div className="memory-card-foot">
              <strong>{card.name}</strong>
              {depth === 0 && (
                <div className="memory-verdict" data-answered={done}>
                  {done ? '✓' : '?'} {card.asks}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
