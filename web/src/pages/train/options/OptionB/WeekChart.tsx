import { dayLabels } from '../../shared/dayLabels';
import { RepertoireCard } from '../../../repertoire/shared/RepertoireCard/RepertoireCard';

type WeekChartProps = {
  tone: 'accent' | 'ink';
  heading: string;
  // Oldest first, ending today. null leaves a gap.
  values: (number | null)[];
  max: number;
  unit?: string;
};

export function WeekChart({
  tone,
  heading,
  values,
  max,
  unit = '',
}: WeekChartProps) {
  return (
    <RepertoireCard>
      <div className={`week-chart week-chart-${tone}`}>
        <h3 className="week-chart-heading">{heading}</h3>
        <ol className="week-chart-days">
          {values.map((value, index) => {
            const day = dayLabels(values.length - 1 - index);
            return (
              <li key={day.long} className="week-chart-day">
                <span className="week-chart-plot">
                  <span className="week-chart-value">
                    {value === null ? '–' : `${value}${unit}`}
                  </span>
                  {value !== null && (
                    <span
                      className="week-chart-bar"
                      style={{ height: `${(value / max) * 100}%` }}
                    />
                  )}
                </span>
                <span className="week-chart-label">{day.short}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </RepertoireCard>
  );
}
