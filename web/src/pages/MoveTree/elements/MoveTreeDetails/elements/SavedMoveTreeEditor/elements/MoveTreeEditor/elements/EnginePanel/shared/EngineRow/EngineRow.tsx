import type { ReactNode } from 'react';
import './EngineRow.css';

type EngineRowProps = {
  value: string;
  valueOnBlack?: boolean;
  label: ReactNode;
  bar: ReactNode;
};

export function EngineRow({
  value,
  valueOnBlack = false,
  label,
  bar,
}: EngineRowProps) {
  return (
    <div className="engine-row">
      <span
        className={
          valueOnBlack
            ? 'engine-row-value engine-row-value-black'
            : 'engine-row-value'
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
