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
    {
      key: 'yours' as const,
      label: 'Train your moves',
      hint: 'Play your lines, and name all your moves where you have several',
    },
    {
      key: 'opponents' as const,
      label: "Train opponent's moves",
      hint: 'Play their side, and name all their replies',
    },
  ];

  return (
    <div className="training-switches">
      {rows.map(({ key, label, hint }) => (
        <div className="training-switch" key={key}>
          <label htmlFor={id + key} className="training-switch-label">
            {label}
          </label>
          <ToggleSwitch
            small
            id={id + key}
            descriptionId={`${id}${key}-hint`}
            checked={on[key]}
            onChange={(checked) => change({ ...on, [key]: checked })}
          />
          <p id={`${id}${key}-hint`} className="training-switch-hint">
            {hint}
          </p>
        </div>
      ))}
    </div>
  );
}
