import type { CSSProperties } from 'react';
import { axisTicks } from './elements/axisTicks/axisTicks';
import { dayLabels } from './elements/dayLabels/dayLabels';
import './BarChart.css';

const TONE_CLASS = {
  accent: 'bar-chart bar-chart-accent',
  ink: 'bar-chart bar-chart-ink',
} as const;

type BarChartProps = {
  tone: keyof typeof TONE_CLASS;
  title: string;
  // One a day, oldest first, ending today. null: nothing that day.
  values: (number | null)[];
  // The top of the axis, when it isn't simply the largest value.
  max?: number;
  unit?: string;
};

export function BarChart({
  tone,
  title,
  values,
  max = Math.max(...values.map((value) => value ?? 0)),
  unit = '',
}: BarChartProps) {
  const ticks = axisTicks(max);
  const share = (value: number) =>
    // as-reason: CSSProperties has no custom properties.
    ({ '--share': value / ticks[ticks.length - 1] }) as CSSProperties;

  return (
    <figure className={TONE_CLASS[tone]}>
      <figcaption className="bar-chart-title">
        {title}{' '}
        <span className="bar-chart-range">Last {values.length} days</span>
      </figcaption>
      <div className="bar-chart-plot">
        {ticks.map((tick) => (
          <div key={tick} className="bar-chart-tick" style={share(tick)}>
            <span className="bar-chart-tick-label">
              {tick}
              {unit}
            </span>
          </div>
        ))}
        <div className="bar-chart-bars">
          {values.map((value, i) => {
            const day = dayLabels(values.length - 1 - i);
            const text = value === null ? 'None' : `${value}${unit}`;
            return (
              <div
                key={day.long}
                className="bar-chart-column"
                role="img"
                tabIndex={0}
                aria-label={`${day.long}: ${text}`}
              >
                <div className="bar-chart-bar" style={share(value ?? 0)}>
                  <span className="bar-chart-value">{text}</span>
                </div>
                <span className="bar-chart-day">{day.short}</span>
              </div>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
