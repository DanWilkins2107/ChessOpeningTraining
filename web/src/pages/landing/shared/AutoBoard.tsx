import { useEffect, useMemo, useState } from 'react';
import { Board } from '../../../elements/Board/Board';
import { linePosition } from '../../../shared/linePosition/linePosition';
import { Side } from '../../../shared/Side/Side';

const LINES = [
  {
    name: 'Italian Game',
    side: Side.White,
    moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3',
  },
  { name: 'Caro-Kann', side: Side.Black, moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6' },
  {
    name: "Queen's Gambit",
    side: Side.White,
    moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7',
  },
].map((line) => ({ ...line, moves: line.moves.split(' ') }));

// Plays through a few openings on a loop.
export function AutoBoard() {
  const [{ index, ply }, setAt] = useState({ index: 0, ply: 5 });
  const line = LINES[index];
  const ended = ply === line.moves.length;

  useEffect(() => {
    // Someone who prefers less motion gets a still board.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(
      () =>
        setAt(
          ended
            ? { index: (index + 1) % LINES.length, ply: 0 }
            : { index, ply: ply + 1 },
        ),
      ended ? 2600 : 1000,
    );
    return () => clearTimeout(timer);
  }, [index, ply, ended]);

  const position = useMemo(
    () => linePosition(line.moves.slice(0, ply)),
    [line, ply],
  );

  return (
    <figure className="auto-board">
      <Board
        position={position}
        orientation={line.side}
        animatePieces
        showMoveHints={false}
      />
      <figcaption>
        <b>{line.name}</b>
        <span className="auto-board-moves">
          {line.moves.map((san, i) => (
            <span key={i} data-played={i < ply} data-latest={i === ply - 1}>
              {i % 2 === 0 && `${i / 2 + 1}.`}
              {san}
            </span>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
