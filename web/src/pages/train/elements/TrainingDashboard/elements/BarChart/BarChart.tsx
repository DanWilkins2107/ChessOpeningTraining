import type { CSSProperties } from 'react';
import { axisTicks } from './elements/axisTicks/axisTicks';
import { dayLabels } from './elements/dayLabels/dayLabels';
import './BarChart.css';

const TONE_CLASS = {
  accent: 'bar-chart bar-chart-accent',
  ink: 'bar-chart bar-chart-ink',
} as const;

const LOADING_DAILY_VALUES = Array.from({ length: 7 }, () => null);
const LOADING_MAX = 4;

type BarChartProps = {
  tone: keyof typeof TONE_CLASS;
  title: string;
  values: (number | null)[] | null;
  axisMax?: number;
  unit?: string;
};

export function BarChart({
  tone,
  title,
  values,
  axisMax = values ? Math.max(...values.map((value) => value ?? 0)) : undefined,
  unit = '',
}: BarChartProps) {
  const dailyValues = values ?? LOADING_DAILY_VALUES;
  const ticks = axisTicks(axisMax ?? LOADING_MAX);
  const share = (value: number) =>
    // as-reason: CSSProperties has no custom properties.
    ({ '--share': value / ticks[ticks.length - 1] }) as CSSProperties;

  return (
    <figure className={TONE_CLASS[tone]}>
      <figcaption className="bar-chart-title">
        {title}{' '}
        <span className="bar-chart-range">Last {dailyValues.length} days</span>
      </figcaption>
      <div className="bar-chart-plot">
        {ticks.map((tick) => (
          <div key={tick} className="bar-chart-tick" style={share(tick)}>
            {axisMax !== undefined && (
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
