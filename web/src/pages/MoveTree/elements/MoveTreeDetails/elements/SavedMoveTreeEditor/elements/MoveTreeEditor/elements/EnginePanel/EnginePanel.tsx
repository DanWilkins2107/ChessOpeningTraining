import { useState } from 'react';
import type { Engine } from '../../shared/Engine/Engine';
import { EngineNotice } from './elements/EngineNotice/EngineNotice';
import { EngineOptions } from './elements/EngineOptions/EngineOptions';
import { EngineStatus } from './elements/EngineStatus/EngineStatus';
import { EngineStatusLoading } from './elements/EngineStatusLoading/EngineStatusLoading';
import { GearIcon } from './elements/GearIcon/GearIcon';
import { IconButton } from '../../../../../../../../../../shared/IconButton/IconButton';
import { ToggleSwitch } from '../../../../../../../../../../shared/ToggleSwitch/ToggleSwitch';
import './EnginePanel.css';

export function EnginePanel({ engine }: { engine: Engine }) {
  const [showOptions, setShowOptions] = useState(false);
  const { settings, changeSettings, failed, depth, searching, lines } = engine;

  return (
    <div className="engine-panel">
      <div className="engine-panel-header">
        <ToggleSwitch
          label="Engine"
          small
          checked={settings.on}
          onChange={(on) => changeSettings({ on })}
        />
        <span className="engine-panel-name">Stockfish 19</span>
        <IconButton
          label="Engine settings"
          expanded={showOptions}
          onClick={() => setShowOptions(!showOptions)}
        >
          <GearIcon />
        </IconButton>
      </div>
      {showOptions && (
        <EngineOptions settings={settings} onChange={changeSettings} />
      )}
      {settings.on &&
        (lines.length > 0 ? (
          <EngineStatus
            score={lines[0].score}
            depth={depth}
            maxDepth={settings.maxDepth}
            searching={searching}
          />
        ) : searching ? (
          <EngineStatusLoading />
        ) : (
          <EngineNotice failed={failed} />
        ))}
    </div>
  );
}
