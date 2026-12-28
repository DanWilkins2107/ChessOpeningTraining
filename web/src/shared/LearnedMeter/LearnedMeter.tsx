import type { CSSProperties } from 'react';
import { fakeLearned } from './fakeLearned';
import './LearnedMeter.css';

// PROTOTYPE: ?meter=a|b|c|d picks the phone layout. Desktop ignores it.
const option = new URLSearchParams(location.search).get('meter') ?? 'a';

export function LearnedMeter({ name }: { name: string }) {
  const percent = fakeLearned(name);
  if (percent === null)
    return <span className="learned-meter learned-meter-empty">No moves</span>;
  return (
    <span
      className={`learned-meter learned-meter-${option}`}
      title={`${percent}% learned`}
    >
      <span className="learned-meter-track" aria-hidden="true">
        <span
          className="learned-meter-fill"
          style={{ '--share': percent / 100 } as CSSProperties}
        />
      </span>
      <span className="learned-meter-value">
        {percent}%<span className="learned-meter-word"> learned</span>
      </span>
    </span>
  );
}
