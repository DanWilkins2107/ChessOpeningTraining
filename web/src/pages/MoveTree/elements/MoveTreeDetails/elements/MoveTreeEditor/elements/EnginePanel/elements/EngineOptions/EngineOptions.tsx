import type { EngineSettings } from '../../../../shared/EngineSettings/EngineSettings';
import { SettingChoice } from './elements/SettingChoice/SettingChoice';
import './EngineOptions.css';

type EngineOptionsProps = {
  settings: EngineSettings;
  onChange: (changes: Partial<EngineSettings>) => void;
};

export function EngineOptions({ settings, onChange }: EngineOptionsProps) {
  return (
    <div className="engine-options">
      <SettingChoice
        label="Lines"
        options={[1, 2, 3, 4, 5]}
        value={settings.lines}
        onChange={(lines) => onChange({ lines })}
      />
      <SettingChoice
        label="Depth"
        options={[20, 30, 40, null]}
        value={settings.maxDepth}
        format={(depth) => (depth === null ? '∞' : String(depth))}
        onChange={(maxDepth) => onChange({ maxDepth })}
      />
      <SettingChoice
        label="Memory"
        options={[16, 64, 256]}
        value={settings.memoryMb}
        format={(mb) => `${mb} MB`}
        onChange={(memoryMb) => onChange({ memoryMb })}
      />
    </div>
  );
}
