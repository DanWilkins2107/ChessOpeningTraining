import { dayLabels } from '../../shared/dayLabels';

type WeekBarsProps = {
  label: string;
  values: (number | null)[];
  max: number;
  unit?: string;
};

// One bar per day, oldest first, the last being today. Null draws no bar.
export function WeekBars({ label, values, max, unit = '' }: WeekBarsProps) {
  return (
    <ol className="option-a-week" aria-label={label}>
      {values.map((value, index) => {
        const day = dayLabels(values.length - 1 - index);
        return (
          <li key={day.long} className="option-a-day">
            <span className="option-a-plot">
              <span className="option-a-value">
                {value === null ? '–' : `${value}${unit}`}
              </span>
              {value !== null && (
                <span
                  className="option-a-bar"
                  style={{ height: `${(value / max) * 100}%` }}
                />
              )}
            </span>
            {day.short}
          </li>
        );
      })}
    </ol>
  );
}
