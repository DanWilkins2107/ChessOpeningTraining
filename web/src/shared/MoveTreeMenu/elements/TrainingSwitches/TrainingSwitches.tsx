import { useId, useState } from 'react';
import { ToggleSwitch } from '../../../ToggleSwitch/ToggleSwitch';
import './TrainingSwitches.css';

// Prototype only: kept in memory, by tree name, until the page reloads.
const stub = new Map<string, { yours: boolean; opponents: boolean }>();

type TrainingSwitchesProps = { name: string };

export function TrainingSwitches({ name }: TrainingSwitchesProps) {
  const id = useId();
  const [on, setOn] = useState(
    stub.get(name) ?? { yours: true, opponents: true },
  );
  const change = (next: typeof on) => {
    stub.set(name, next);
    setOn(next);
  };
  const rows = [
    { key: 'yours' as const, label: 'Train your moves' },
    { key: 'opponents' as const, label: "Train opponent's moves" },
  ];

  return (
    <div className="training-switches">
      {rows.map(({ key, label }) => (
        <div className="training-switch" key={key}>
          <label htmlFor={id + key} className="training-switch-label">
            {label}
          </label>
          <ToggleSwitch
            id={id + key}
            checked={on[key]}
            onChange={(checked) => change({ ...on, [key]: checked })}
          />
        </div>
      ))}
    </div>
  );
}
