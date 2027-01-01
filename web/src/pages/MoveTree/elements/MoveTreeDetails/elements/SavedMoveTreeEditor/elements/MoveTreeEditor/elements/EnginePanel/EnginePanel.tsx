import { useState } from 'react';
import type { Engine } from '../../shared/Engine/Engine';
import { EngineLines } from './elements/EngineLines/EngineLines';
import { EngineNotice } from './elements/EngineNotice/EngineNotice';
import { EngineOptions } from './elements/EngineOptions/EngineOptions';
import { EngineSearching } from './elements/EngineSearching/EngineSearching';
import { EngineStatus } from './elements/EngineStatus/EngineStatus';
import { GearIcon } from '../../../../../../../../../../shared/GearIcon/GearIcon';
import { IconButton } from '../../../../../../../../../../shared/IconButton/IconButton';
import { ToggleSwitch } from '../../../../../../../../../../shared/ToggleSwitch/ToggleSwitch';
import './EnginePanel.css';

type EnginePanelProps = {
  fen: string;
  engine: Engine;
  onHoverLine: (index: number | undefined) => void;
};

export function EnginePanel({ fen, engine, onHoverLine }: EnginePanelProps) {
  const [showOptions, setShowOptions] = useState(false);
  const {
    settings,
    changeSettings,
    failed,
    downloadPercent,
    depth,
    searching,
    lines,
  } = engine;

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
          <>
            <EngineStatus
              score={lines[0].score}
              depth={depth}
              maxDepth={settings.maxDepth}
              searching={searching}
            />
            <EngineLines fen={fen} lines={lines} onHoverLine={onHoverLine} />
          </>
        ) : searching ? (
          <EngineSearching downloadPercent={downloadPercent} />
        ) : (
          <EngineNotice failed={failed} />
        ))}
    </div>
  );
}
