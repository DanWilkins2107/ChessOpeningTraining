import './LearnedMeter.css';

export function LearnedMeter({ percent }: { percent: number | null }) {
  if (percent === null) return <span className="learned-meter">No moves</span>;
  return (
    <span className="learned-meter" title={`${percent}% learned`}>
      <span className="learned-meter-track" aria-hidden="true">
        <span className="learned-meter-fill" style={{ width: `${percent}%` }} />
      </span>
      <span className="learned-meter-value">
        {percent}%<span className="learned-meter-word"> learned</span>
      </span>
    </span>
  );
}
