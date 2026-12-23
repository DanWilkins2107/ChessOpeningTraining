import type { ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import knight from '../../shared/pieces/bN.svg';
import rook from '../../shared/pieces/bR.svg';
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
    short: date.toLocaleDateString('en-GB', { weekday: 'short' }),
    long: date.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }),
  };
};

function Pane({
  tone,
  heading,
  piece,
  figure,
  caption,
  children,
  history,
}: {
  tone: 'accent' | 'ink';
  heading: string;
  piece: string;
  figure: string;
  caption: string;
  children: ReactNode;
  history: ReactNode;
}) {
  return (
    <section className={`dash-pane dash-pane-${tone}`} aria-label={heading}>
      <div className="dash-today">
        <img src={piece} alt="" className="dash-piece" />
        <h2 className="dash-heading">{heading}</h2>
        <p className="dash-figure">
          <strong>{figure}</strong> {caption}
        </p>
        {children}
      </div>
      <div className="dash-history">{history}</div>
    </section>
  );
}

function Week({
  title,
  values,
  max,
  unit,
  none,
}: {
  title: string;
  values: (number | null)[];
  max: number;
  unit: string;
  none: string;
}) {
  return (
    <>
      <h3 className="dash-history-heading">
        {title} <span>Last 7 days</span>
      </h3>
      <ol className="dash-week">
        {values.map((value, index) => {
          const daysAgo = values.length - 1 - index;
          const { short, long } = dayLabels(daysAgo);
          const today = daysAgo === 0;
          const text = value === null ? none : `${value}${unit}`;
          return (
            <li key={long} title={`${long}: ${text}`}>
              <div className="dash-plot">
                <span className="dash-value">{value ?? '–'}</span>
                <span
                  className="dash-bar"
                  style={{ height: `${((value ?? 0) / max) * 80}%` }}
                />
              </div>
              <span className={today ? 'dash-day dash-day-today' : 'dash-day'}>
                {today ? 'Today' : short}
              </span>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function Totals({ items }: { items: [string, string][] }) {
  return (
    <dl className="dash-totals">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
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
    <div className="dash">
      <h1>Training</h1>
      <div className="dash-panes">
        <Pane
          tone="accent"
          heading="Train"
          piece={knight}
          figure={String(STUB_MOVES.at(-1))}
          caption="moves trained today"
          history={
            <>
              <Week
                title="Training history"
                values={STUB_MOVES}
                max={Math.max(...STUB_MOVES)}
                unit=" moves"
                none="0 moves"
              />
              <Totals
                items={[
                  ['Last 7 days', `${weekMoves} moves`],
                  ['All time', `${STUB_TOTAL_MOVES.toLocaleString()} moves`],
                ]}
              />
            </>
          }
        >
          <div className="dash-actions">
            <Link to={TRAIN_SESSION_ROUTE_PATH} className="dash-primary">
              Quick start
            </Link>
            <Link to={TRAIN_CHOOSE_ROUTE_PATH} className="dash-secondary">
              Choose what to train
            </Link>
          </div>
          <p className="dash-hint">Quick start trains your whole repertoire</p>
        </Pane>
        <Pane
          tone="ink"
          heading="Daily test"
          piece={rook}
          figure={
            done
              ? `${STUB_TODAY_SCORE}%`
              : `${STUB_LINES_DONE}/${DAILY_TEST_LINES}`
          }
          caption={done ? 'scored today' : 'lines done today'}
          history={
            <>
              <Week
                title="Past scores (%)"
                values={scores}
                max={100}
                unit="%"
                none="no score"
              />
              <Totals
                items={[
                  ['Average', `${average}%`],
                  ['Streak', done ? '4 days' : '3 days'],
                ]}
              />
            </>
          }
        >
          <div className="dash-actions">
            <Link to={DAILY_TEST_ROUTE_PATH} className="dash-primary">
              {done ? 'View result' : 'Resume test'}
            </Link>
          </div>
          <p className="dash-hint">
            {done
              ? 'Next test tomorrow'
              : `${DAILY_TEST_LINES} lines, one test a day`}
          </p>
        </Pane>
      </div>
    </div>
  );
}
