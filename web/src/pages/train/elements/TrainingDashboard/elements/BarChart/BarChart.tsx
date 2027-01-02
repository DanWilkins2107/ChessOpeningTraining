import type { CSSProperties } from 'react';
import { axisTicks } from './elements/axisTicks/axisTicks';
import { dayLabels } from './elements/dayLabels/dayLabels';
import { LOADING_DAILY_VALUES, LOADING_MAX } from './BarChart.constants';
import './BarChart.css';

type BarChartProps = {
  tone: 'accent' | 'ink';
  title: string;
  // One a day, oldest first, ending today. null: nothing that day, or still
  // loading when it's in place of the whole list.
  values: (number | null)[] | null;
  // The top of the axis, when it isn't simply the largest value.
  max?: number;
  unit?: string;
};

export function BarChart({
  tone,
  title,
  values,
  max = values ? Math.max(...values.map((value) => value ?? 0)) : undefined,
  unit = '',
}: BarChartProps) {
  const dailyValues = values ?? LOADING_DAILY_VALUES;
  const ticks = axisTicks(max ?? LOADING_MAX);
  const share = (value: number) =>
    // as-reason: CSSProperties has no custom properties.
    ({ '--share': value / ticks[ticks.length - 1] }) as CSSProperties;

  return (
    <figure
      className={
        tone === 'accent'
          ? 'bar-chart bar-chart-accent'
          : 'bar-chart bar-chart-ink'
      }
    >
      <figcaption className="bar-chart-title">
        {title}{' '}
        <span className="bar-chart-range">Last {dailyValues.length} days</span>
      </figcaption>
      <div className="bar-chart-plot">
        {ticks.map((tick) => (
          <div key={tick} className="bar-chart-tick" style={share(tick)}>
            {max !== undefined && (
              <span className="bar-chart-tick-label">
                {tick}
                {unit}
              </span>
            )}
          </div>
        ))}
        <div className="bar-chart-bars">
          {dailyValues.map((value, i) => {
            const day = dayLabels(dailyValues.length - 1 - i);
            const dayName = <span className="bar-chart-day">{day.short}</span>;
            if (!values)
              return (
                <div key={day.long} className="bar-chart-column">
                  {dayName}
                </div>
              );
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
                {dayName}
              </div>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
