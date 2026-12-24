import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../elements/Board/Board';
import { Button } from '../../shared/Button/Button';
import rook from '../../shared/pieces/bR.svg';
import whiteKing from '../../shared/pieces/wK.svg';
import blackKing from '../../shared/pieces/bK.svg';
import { linePosition } from '../MoveTree/elements/MoveTreeDetails/elements/MoveTreeEditor/elements/linePosition/linePosition';
import { REPERTOIRE_ROUTE_PATH } from '../repertoire/router.constants';
import { STUB_LINES } from './stubLines.constants';
import './page.css';
import './panels.css';

// Prototype: stub lines, nothing saved. `?line=4` opens on a given line.
// `?v=a|b|c` picks a side panel: a = tidied, b = one panel, c = prompt first.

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

function Steps({ done }: { done: number }) {
  const total = STUB_LINES.length;
  return (
    <section className="daily-test-steps">
      <h1 className="daily-test-steps-heading">
        Daily test
        <span>
          {done < total ? `Line ${done + 1} of ${total}` : 'All done'}
        </span>
      </h1>
      <ol className="daily-test-steps-list" aria-label="Lines">
        {STUB_LINES.map((_, i) => (
          <li
            key={i}
            data-state={i < done ? 'done' : i === done ? 'current' : 'todo'}
          >
            {i < done ? '✓' : i + 1}
          </li>
        ))}
      </ol>
    </section>
  );
}

function MovesInline({ moves, asking }: { moves: string[]; asking: boolean }) {
  const cells = asking ? [...moves, '?'] : moves;
  return (
    <p className="daily-test-inline" aria-label="Moves so far">
      {cells.map((san, i) => (
        <span key={i} className="daily-test-inline-move">
          {i % 2 === 0 && (
            <span className="daily-test-moves-number">{i / 2 + 1}.</span>
          )}
          <span className={san === '?' ? 'daily-test-asked-chip' : undefined}>
            {san}
          </span>
        </span>
      ))}
    </p>
  );
}

export function DailyTestPage() {
  const [params] = useSearchParams();
  const variant = params.get('v') ?? 'a';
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

  const title = (
    <div className="daily-test-title">
      <span className="daily-test-king">
        <img
          src={finished || line.side === 'white' ? whiteKing : blackKing}
          alt=""
        />
      </span>
      <div>
        <h2 className="daily-test-prompt-heading">
          {finished
            ? 'Test done'
            : `${line.side === 'white' ? 'White' : 'Black'} to move`}
        </h2>
        <p className="daily-test-prompt-source">
          {finished ? 'Come back tomorrow for ten more lines.' : line.name}
        </p>
      </div>
    </div>
  );
  const status = !finished && (
    <p
      className="daily-test-feedback"
      data-tone={feedback?.tone ?? 'idle'}
      role="status"
    >
      {feedback?.text ?? 'Play the move from your repertoire.'}
    </p>
  );

  return (
    <div className="daily-test-page" data-variant={variant}>
      {variant === 'c' ? <Steps done={index} /> : <Progress done={index} />}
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
        {variant === 'c' ? (
          <div className="daily-test-hero" data-tone={feedback?.tone ?? 'idle'}>
            {title}
            {status}
          </div>
        ) : (
          <>
            {title}
            {status}
          </>
        )}
        {!finished && variant !== 'c' && (
          <MovesSoFar moves={shown} asking={asking} />
        )}
        {!finished && variant !== 'a' && (
          <MovesInline moves={shown} asking={asking} />
        )}
        <div className="daily-test-action">
          {finished ? (
            <Link className="daily-test-back" to={REPERTOIRE_ROUTE_PATH}>
              Back to repertoire
            </Link>
          ) : (
            <Button variant="secondary" disabled={!asking} onClick={skip}>
              Skip move
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
