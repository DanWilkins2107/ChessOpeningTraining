import { useState } from 'react';
import type { Engine } from '../../shared/Engine/Engine';
import { EngineDownload } from './elements/EngineDownload/EngineDownload';
import { EngineLines } from './elements/EngineLines/EngineLines';
import { EngineNotice } from './elements/EngineNotice/EngineNotice';
import { EngineOptions } from './elements/EngineOptions/EngineOptions';
import { EngineStatus } from './elements/EngineStatus/EngineStatus';
import { EngineStatusLoading } from './elements/EngineStatusLoading/EngineStatusLoading';
import { GearIcon } from './elements/GearIcon/GearIcon';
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
  const { settings, changeSettings, failed, loaded, depth, searching, lines } =
    engine;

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
        ) : searching && loaded ? (
          <EngineStatusLoading />
        ) : searching ? (
          // TODO b6ee6aec 2027-02-25: replace with the real download progress.
          <EngineDownload percent={42} />
        ) : (
          <EngineNotice failed={failed} />
        ))}
    </div>
  );
}
