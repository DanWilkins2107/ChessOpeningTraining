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
} from './stubProgress.constants';
import './page.css';

const dayLabels = (daysAgo: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return {
    short: date.toLocaleDateString('en-GB', { weekday: 'narrow' }),
    long: date.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }),
  };
};

function Moves() {
  const most = Math.max(...STUB_MOVES);
  return (
    <section className="bento-tile bento-moves" aria-labelledby="moves">
      <p className="bento-figure">
        <strong>{STUB_MOVES.at(-1)}</strong>
        <span id="moves">moves today</span>
      </p>
      <ol aria-label="Moves trained in the last 7 days">
        {STUB_MOVES.map((moves, index) => {
          const { short, long } = dayLabels(STUB_MOVES.length - 1 - index);
          return (
            <li key={long} title={`${long}: ${moves} moves`}>
              <span
                className="bento-bar"
                style={{ '--share': moves / most } as CSSProperties}
              >
                <span className="bento-hidden">{moves} moves</span>
              </span>
              <span>{short}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function DailyTest({ done }: { done: boolean }) {
  const linesDone = done ? DAILY_TEST_LINES : STUB_LINES_DONE;
  return (
    <Link to={DAILY_TEST_ROUTE_PATH} className="bento-tile bento-test">
      <h2>Daily test</h2>
      <p className="bento-figure">
        <strong>
          {done ? `${STUB_TODAY_SCORE}%` : `${linesDone}/${DAILY_TEST_LINES}`}
        </strong>
      </p>
      <span className="bento-go">{done ? 'View result' : 'Resume'}</span>
      <span
        className="bento-rank"
        role="img"
        aria-label={`${linesDone} of ${DAILY_TEST_LINES} lines done`}
      >
        {Array.from({ length: DAILY_TEST_LINES }, (_, line) => (
          <span
            key={line}
            className={line < linesDone ? 'bento-line-done' : undefined}
          >
            {line === Math.min(linesDone, DAILY_TEST_LINES - 1) && (
              <img src={done ? whiteQueen : whitePawn} alt="" />
            )}
          </span>
        ))}
      </span>
    </Link>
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
    <section className="bento-tile bento-scores" aria-labelledby="scores">
      <h2 id="scores">Test scores</h2>
      <ol aria-label="Test scores in the last 7 days">
        {scores.map((score, index) => {
          const { short, long } = dayLabels(scores.length - 1 - index);
          return (
            <li
              key={long}
              title={`${long}: ${score === null ? 'no score' : `${score}%`}`}
            >
              <span className="bento-square">
                {score !== null && <img src={pieceFor(score)} alt="" />}
              </span>
              <strong>{score === null ? '–' : `${score}%`}</strong>
              <span>{short}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function Train() {
  // Prototype only: `?daily=done` shows today's test finished.
  const done = useSearchParams()[0].get('daily') === 'done';
  const scores = [...STUB_SCORES.slice(0, -1), done ? STUB_TODAY_SCORE : null];

  return (
    <div className="bento">
      <h1 className="bento-hidden">Training</h1>
      <Link to={TRAIN_SESSION_ROUTE_PATH} className="bento-tile bento-train">
        <h2>
          Train
          <br />
          everything
        </h2>
        <span className="bento-go">Start</span>
        <img src={knight} alt="" />
      </Link>
      <Moves />
      <DailyTest done={done} />
      <Link to={TRAIN_CHOOSE_ROUTE_PATH} className="bento-tile bento-choose">
        <h2>Choose what to train</h2>
        <span className="bento-pick" aria-hidden>
          <img src={whitePawn} alt="" />
          <img src={whiteBishop} alt="" />
          <img src={whiteRook} alt="" />
        </span>
      </Link>
      <Scores scores={scores} />
    </div>
  );
}
