import { useEffect, useMemo, useState } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { Side } from '../../../../../../shared/Side/Side';
import './OpeningsBoard.css';

const OPENINGS = [
  {
    name: 'Italian Game',
    side: Side.White,
    moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6'.split(' '),
  },
  {
    name: 'Caro-Kann',
    side: Side.Black,
    moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6'.split(' '),
  },
  {
    name: 'Queen’s Gambit',
    side: Side.White,
    moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7'.split(' '),
  },
];

// Plays through a few openings on a loop.
export function OpeningsBoard() {
  const [{ index, played }, setAt] = useState({ index: 0, played: 0 });
  const { name, side, moves } = OPENINGS[index];
  const still = prefersReducedMotion();
  const shown = still ? moves.length : played;
  const ended = shown === moves.length;

  useEffect(() => {
    if (still) return;
    const timer = setTimeout(
      () =>
        setAt(
          ended
            ? { index: (index + 1) % OPENINGS.length, played: 0 }
            : { index, played: played + 1 },
        ),
      ended ? 2500 : 900,
    );
    return () => clearTimeout(timer);
  }, [still, index, played, ended]);

  const position = useMemo(
    () => linePosition(moves.slice(0, shown)),
    [moves, shown],
  );

  return (
    <figure className="openings-board">
      {/* Decorative: screen readers and the tab key skip it. */}
      <div key={index} className="openings-board-frame" inert>
        <Board
          position={position}
          orientation={side}
          animatePieces
          showMoveHints={false}
        />
      </div>
      <figcaption>
        <b>{name}</b>
        <span className="openings-board-moves" aria-hidden="true">
          {moves.map((san, i) => (
            <span key={i} data-played={i < shown} data-latest={i === shown - 1}>
              {i % 2 === 0 && `${i / 2 + 1}.`}
              {san}
            </span>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
