import type { ReactNode } from 'react';
import './EngineRow.css';

type EngineRowProps = {
  value: string;
  black?: boolean;
  label: ReactNode;
  bar: ReactNode;
};

export function EngineRow({
  value,
  black = false,
  label,
  bar,
}: EngineRowProps) {
  return (
    <div className="engine-row">
      <span
        className={
          black ? 'engine-row-value engine-row-value-black' : 'engine-row-value'
        }
      >
        {value}
      </span>
      <div className="engine-row-progress">
        <span className="engine-row-label">{label}</span>
        {bar}
      </div>
    </div>
  );
}
