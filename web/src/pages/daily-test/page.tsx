import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../elements/Board/Board';
import { Button } from '../../shared/Button/Button';
import rook from '../../shared/pieces/bR.svg';
import { linePosition } from '../MoveTree/elements/linePosition/linePosition';
import { REPERTOIRE_ROUTE_PATH } from '../repertoire/router.constants';
import { STUB_LINES } from './stubLines.constants';
import './page.css';

// Prototype: stub lines, nothing saved. `?line=4` opens on a given line.

type Feedback = { tone: 'right' | 'wrong' | 'skipped'; text: string } | null;

const REPLY_DELAY_MS = 600;

function Progress({ done }: { done: number }) {
  const total = STUB_LINES.length;
  return (
    <section className="daily-test-progress">
      <img src={rook} alt="" className="daily-test-progress-piece" />
      <h1 className="daily-test-progress-heading">Daily test</h1>
      <p className="daily-test-progress-count">
        {done < total
          ? `Line ${done + 1} of ${total}`
          : `${total} of ${total} done`}
      </p>
      <div
        className="daily-test-segments"
        role="progressbar"
        aria-label="Lines done"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
      >
        {STUB_LINES.map((_, i) => (
          <span
            key={i}
            className="daily-test-segment"
            data-state={i < done ? 'done' : i === done ? 'current' : 'todo'}
          />
        ))}
      </div>
    </section>
  );
}

function MovesSoFar({ moves, asking }: { moves: string[]; asking: boolean }) {
  const cells = asking ? [...moves, '?'] : moves;
  const rows = Array.from({ length: Math.ceil(cells.length / 2) }, (_, i) =>
    cells.slice(i * 2, i * 2 + 2),
  );
  return (
    <ol className="daily-test-moves" aria-label="Moves so far">
      {rows.map((row, i) => (
        <li key={i} className="daily-test-moves-row">
          <span className="daily-test-moves-number">{i + 1}.</span>
          {row.map((san, j) => (
            <span
              key={j}
              className={
                san === '?' ? 'daily-test-move-asked' : 'daily-test-move'
              }
            >
              {san}
            </span>
          ))}
        </li>
      ))}
    </ol>
  );
}

export function DailyTestPage() {
  const [params] = useSearchParams();
  const [index, setIndex] = useState(Number(params.get('line') ?? 1) - 1);
  const [ply, setPly] = useState(STUB_LINES[index]?.startPly ?? 0);
  const [feedback, setFeedback] = useState<Feedback>(null);

  const finished = index >= STUB_LINES.length;
  const line = STUB_LINES[Math.min(index, STUB_LINES.length - 1)]!;
  const shown = useMemo(() => line.moves.slice(0, ply), [line, ply]);
  const position = useMemo(() => linePosition(shown), [shown]);
  const ownPly = line.side === 'white' ? 0 : 1;
  const asking = !finished && ply < line.moves.length && ply % 2 === ownPly;

  // After your move: play the reply, or go on to the next line.
  useEffect(() => {
    if (finished || asking) return;
    const timer = setTimeout(() => {
      if (ply + 1 < line.moves.length) {
        setPly(ply + 1);
      } else {
        setIndex(index + 1);
        setPly(STUB_LINES[index + 1]?.startPly ?? ply);
      }
      setFeedback(null);
    }, REPLY_DELAY_MS);
    return () => clearTimeout(timer);
  }, [finished, asking, ply, line, index]);

  const play = (move: PartialMove) => {
    const chess = new Chess();
    for (const san of shown) chess.move(san);
    const played = chess.move(move);
    if (played === null) return;
    if (played.san === line.moves[ply]) {
      setFeedback({ tone: 'right', text: 'Correct' });
      setPly(ply + 1);
    } else {
      setFeedback({
        tone: 'wrong',
        text: `${played.san} isn't in your repertoire here. Try again.`,
      });
    }
  };

  const skip = () => {
    setFeedback({ tone: 'skipped', text: `The move was ${line.moves[ply]}` });
    setPly(ply + 1);
  };

  return (
    <div className="daily-test-page">
      <Progress done={index} />
      <div className="daily-test-board">
        <Board
          key={index}
          position={position}
          orientation={line.side}
          animatePieces
          showMoveHints
          onMove={asking ? play : undefined}
        />
      </div>
      <section className="daily-test-prompt">
        {finished ? (
          <>
            <h2 className="daily-test-prompt-heading">Test done</h2>
            <p className="daily-test-prompt-source">
              Come back tomorrow for ten more lines.
            </p>
            <Link to={REPERTOIRE_ROUTE_PATH}>Back to repertoire</Link>
          </>
        ) : (
          <>
            <div className="daily-test-prompt-title">
              <span className="daily-test-side" data-side={line.side} />
              <div>
                <h2 className="daily-test-prompt-heading">
                  {line.side === 'white' ? 'White' : 'Black'} to move
                </h2>
                <p className="daily-test-prompt-source">{line.name}</p>
              </div>
            </div>
            <p
              className="daily-test-feedback"
              data-tone={feedback?.tone ?? 'idle'}
              role="status"
            >
              {feedback?.text ?? 'Play the move from your repertoire.'}
            </p>
            <MovesSoFar moves={shown} asking={asking} />
            <Button variant="secondary" disabled={!asking} onClick={skip}>
              Skip move
            </Button>
          </>
        )}
      </section>
    </div>
  );
}
