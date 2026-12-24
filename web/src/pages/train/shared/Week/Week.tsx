import type { CSSProperties } from 'react';
import { dayLabels } from '../dayLabels';
import './Week.css';

type RowProps = {
  tone: 'moves' | 'scores';
  label: string;
  values: (number | null)[];
  max: number;
  unit: string;
};

function Row({ tone, label, values, max, unit }: RowProps) {
  return (
    <div className={`week-row week-row-${tone}`}>
      <h3 className="week-row-label">{label}</h3>
      {values.map((value, i) => {
        const day = dayLabels(values.length - 1 - i).long;
        const text = value === null ? '–' : `${value}${unit}`;
        return (
          <div
            key={day}
            className="week-cell"
            role="img"
            aria-label={`${day}: ${value === null ? 'no score' : text}`}
          >
            <span className="week-value">{text}</span>
            {value !== null && (
              <span
                className="week-bar"
                style={{ '--share': value / max } as CSSProperties}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

type WeekProps = {
  // Both cover the last 7 days, oldest first, ending today.
  moves: number[];
  // null: no test finished that day (or today's isn't finished yet).
  scores: (number | null)[];
  streak: number;
};

export function Week({ moves, scores, streak }: WeekProps) {
  return (
    <section className="week" aria-label="Last 7 days">
      <p className="week-streak">
        <span className="week-streak-count">{streak}</span> day streak
      </p>
      <div className="week-grid">
        <div className="week-today" />
        <Row
          tone="moves"
          label="Moves trained"
          values={moves}
          max={Math.max(...moves, 1)}
          unit=""
        />
        <Row
          tone="scores"
          label="Test score"
          values={scores}
          max={100}
          unit="%"
        />
        <div className="week-row week-days" aria-hidden="true">
          {moves.map((_, i) => {
            const daysAgo = moves.length - 1 - i;
            return (
              <span key={daysAgo} className="week-day">
                {daysAgo === 0 ? 'Today' : dayLabels(daysAgo).short}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
