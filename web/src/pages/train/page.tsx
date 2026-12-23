import type { CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import knight from '../../shared/pieces/bN.svg';
import whiteBishop from '../../shared/pieces/wB.svg';
import whiteKnight from '../../shared/pieces/wN.svg';
import whitePawn from '../../shared/pieces/wP.svg';
import whiteQueen from '../../shared/pieces/wQ.svg';
import whiteRook from '../../shared/pieces/wR.svg';
import {
  DAILY_TEST_LINES,
  DAILY_TEST_ROUTE_PATH,
} from '../repertoire/elements/DailyTestCard/DailyTestCard.constants';
import {
  TRAIN_CHOOSE_ROUTE_PATH,
  TRAIN_SESSION_ROUTE_PATH,
} from './router.constants';
import {
  STUB_LINES_DONE,
  STUB_MOVES,
  STUB_SCORES,
  STUB_TODAY_SCORE,
  STUB_TOTAL_MOVES,
} from './stubProgress.constants';
import './page.css';

const dayLabels = (daysAgo: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return {
    short:
      daysAgo === 0
        ? 'Today'
        : date.toLocaleDateString('en-GB', { weekday: 'short' }),
    long: date.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }),
  };
};

// The hills are the week's moves: each day is a point on the skyline, drawn
// on a 700 x 100 grid that stretches to the width of the screen.
const HILL_BASE = 12;
const hillHeight = (moves: number) =>
  HILL_BASE + (moves / Math.max(...STUB_MOVES)) * 68;

function skyline() {
  const points = STUB_MOVES.map((moves, day) => ({
    x: day * 100 + 50,
    y: 100 - hillHeight(moves),
  }));
  const first = points[0]?.y ?? 100;
  const last = points.at(-1)?.y ?? 100;
  const all = [{ x: -50, y: first + 8 }, ...points, { x: 750, y: last + 8 }];
  // Level at every day, so the curve never rises above a day's real value.
  const curves = all.slice(1).map((point, index) => {
    const from = all[index] ?? point;
    const middle = (from.x + point.x) / 2;
    return `C${middle},${from.y} ${middle},${point.y} ${point.x},${point.y}`;
  });
  return `M-50,${first + 8} ${curves.join(' ')} V101 H-50 Z`;
}

function Hills() {
  return (
    <div className="scene-hills">
      <svg viewBox="0 0 700 100" preserveAspectRatio="none" aria-hidden>
        <path d={skyline()} />
      </svg>
      <ol aria-label="Moves trained in the last 7 days">
        {STUB_MOVES.map((moves, index) => {
          const { short, long } = dayLabels(STUB_MOVES.length - 1 - index);
          const today = index === STUB_MOVES.length - 1;
          return (
            <li
              key={long}
              title={`${long}: ${moves} moves`}
              className={today ? 'scene-today' : undefined}
              style={{ '--height': `${hillHeight(moves)}%` } as CSSProperties}
            >
              <span className="scene-peak">
                {today ? <img src={knight} alt="" /> : moves}
              </span>
              <span className="scene-day">{short}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function March({ linesDone }: { linesDone: number }) {
  const promoted = linesDone === DAILY_TEST_LINES;
  return (
    <div
      className="scene-march"
      role="img"
      aria-label={`${linesDone} of ${DAILY_TEST_LINES} lines done`}
    >
      {Array.from({ length: DAILY_TEST_LINES + 1 }, (_, step) => {
        const end = step === DAILY_TEST_LINES;
        return (
          <span
            key={step}
            className={step < linesDone ? 'scene-step-done' : undefined}
            style={{ '--rise': Math.sin(step * 0.9) } as CSSProperties}
          >
            {step === linesDone && !end && <img src={whitePawn} alt="" />}
            {end && (
              <img
                src={whiteQueen}
                alt=""
                className={promoted ? undefined : 'scene-queen-waiting'}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}

function pieceFor(score: number) {
  if (score >= 90) return whiteQueen;
  if (score >= 80) return whiteRook;
  if (score >= 70) return whiteBishop;
  if (score >= 60) return whiteKnight;
  return whitePawn;
}

function Scores({ scores }: { scores: (number | null)[] }) {
  return (
    <ol className="scene-scores" aria-label="Scores in the last 7 days">
      {scores.map((score, index) => {
        const { short, long } = dayLabels(scores.length - 1 - index);
        const text = score === null ? 'no score' : `${score}%`;
        return (
          <li key={long} title={`${long}: ${text}`}>
            {score === null ? (
              <span className="scene-no-score" />
            ) : (
              <img src={pieceFor(score)} alt="" />
            )}
            <strong>{score === null ? '–' : text}</strong>
            <span>{short}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function Train() {
  // Prototype only: `?daily=done` shows today's test finished.
  const done = useSearchParams()[0].get('daily') === 'done';
  const scores = [...STUB_SCORES.slice(0, -1), done ? STUB_TODAY_SCORE : null];
  const taken = scores.filter((score) => score !== null);
  const average = Math.round(
    taken.reduce((sum, score) => sum + score, 0) / taken.length,
  );
  const weekMoves = STUB_MOVES.reduce((sum, moves) => sum + moves, 0);

  return (
    <div className="scene">
      <section className="scene-train" aria-labelledby="train-heading">
        <div className="scene-inner scene-lead">
          <div>
            <h1 id="train-heading">Training</h1>
            <p className="scene-figure">
              <strong>{STUB_MOVES.at(-1)}</strong> moves today
            </p>
            <p className="scene-aside">
              {weekMoves} in 7 days · {STUB_TOTAL_MOVES.toLocaleString('en-GB')}{' '}
              all time
            </p>
          </div>
          <div className="scene-actions">
            <Link to={TRAIN_SESSION_ROUTE_PATH} className="scene-go">
              Quick start
            </Link>
            <Link to={TRAIN_CHOOSE_ROUTE_PATH}>Choose what to train</Link>
          </div>
        </div>
        <Hills />
      </section>
      <section className="scene-test" aria-labelledby="test-heading">
        <svg
          viewBox="0 0 700 30"
          preserveAspectRatio="none"
          className="scene-soil"
          aria-hidden
        >
          <path d="M0,16 C120,-6 230,2 350,15 S590,32 700,10 V31 H0 Z" />
        </svg>
        <div className="scene-inner">
          <div className="scene-lead">
            <div>
              <h2 id="test-heading">Daily test</h2>
              <p className="scene-figure">
                <strong>
                  {done
                    ? `${STUB_TODAY_SCORE}%`
                    : `${STUB_LINES_DONE}/${DAILY_TEST_LINES}`}
                </strong>{' '}
                {done ? 'today' : 'lines today'}
              </p>
              <p className="scene-aside">
                {average}% average · {done ? 4 : 3} day streak
              </p>
            </div>
            <div className="scene-actions">
              <Link to={DAILY_TEST_ROUTE_PATH} className="scene-go">
                {done ? 'View result' : 'Resume test'}
              </Link>
              {done && <span>Next test tomorrow</span>}
            </div>
          </div>
          <March linesDone={done ? DAILY_TEST_LINES : STUB_LINES_DONE} />
          <h3>Past scores</h3>
          <Scores scores={scores} />
          <p className="scene-aside scene-key">
            Score 90% for a queen, 80% a rook, 70% a bishop, 60% a knight
          </p>
        </div>
      </section>
    </div>
  );
}
