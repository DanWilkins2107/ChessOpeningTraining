import type { CSSProperties } from 'react';
import { dayLabels } from '../dayLabels';
import './BarChart.css';

type BarChartProps = {
  tone: 'accent' | 'ink';
  title: string;
  // The last 7 days, oldest first, ending today. null: nothing that day.
  values: (number | null)[];
  // Y axis, from 0 up to the top of the chart.
  ticks: number[];
  unit: string;
};

export function BarChart({ tone, title, values, ticks, unit }: BarChartProps) {
  const top = ticks.at(-1) ?? 1;
  return (
    <figure className={`bar-chart bar-chart-${tone}`}>
      <figcaption className="bar-chart-title">
        {title} <span className="bar-chart-range">Last 7 days</span>
      </figcaption>
      <div className="bar-chart-plot">
        {ticks.map((tick) => (
          <div
            key={tick}
            className="bar-chart-tick"
            style={{ '--share': tick / top } as CSSProperties}
          >
            <span className="bar-chart-tick-label">
              {tick}
              {unit}
            </span>
          </div>
        ))}
        <div className="bar-chart-bars">
          {values.map((value, i) => {
            const daysAgo = values.length - 1 - i;
            const day = dayLabels(daysAgo);
            const text = value === null ? 'None' : `${value}${unit}`;
            return (
              <div
                key={daysAgo}
                className="bar-chart-column"
                role="img"
                tabIndex={0}
                aria-label={`${day.long}: ${text}`}
              >
                <div
                  className="bar-chart-bar"
                  style={{ '--share': (value ?? 0) / top } as CSSProperties}
                >
                  <span className="bar-chart-value">{text}</span>
                </div>
                <span className="bar-chart-day">
                  {daysAgo === 0 ? 'Today' : day.short}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
