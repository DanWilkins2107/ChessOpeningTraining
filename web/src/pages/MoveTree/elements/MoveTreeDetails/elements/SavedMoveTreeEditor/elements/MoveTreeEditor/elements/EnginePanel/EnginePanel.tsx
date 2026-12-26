import { useState } from 'react';
import type { Engine } from '../../shared/Engine/Engine';
import { EngineLines } from './elements/EngineLines/EngineLines';
import { EngineNotice } from './elements/EngineNotice/EngineNotice';
import { EngineOptions } from './elements/EngineOptions/EngineOptions';
import { EngineStatus } from './elements/EngineStatus/EngineStatus';
import { EngineStatusLoading } from './elements/EngineStatusLoading/EngineStatusLoading';
import { GearIcon } from './elements/GearIcon/GearIcon';
import './EnginePanel.css';

type EnginePanelProps = {
  fen: string;
  engine: Engine;
  onHoverLine: (index: number | undefined) => void;
};

export function EnginePanel({ fen, engine, onHoverLine }: EnginePanelProps) {
  const [showOptions, setShowOptions] = useState(false);
  const { settings, changeSettings, failed, depth, searching, lines } = engine;

  return (
    <div className="engine-panel">
      <div className="engine-panel-header">
        {/* A button, not a checkbox: the arrow keys step through the moves
            unless an input has focus. */}
        <button
          type="button"
          role="switch"
          className="engine-panel-switch"
          aria-label="Engine"
          aria-checked={settings.on}
          onClick={() => changeSettings({ on: !settings.on })}
        />
        <span className="engine-panel-name">Stockfish 19</span>
        <button
          type="button"
          className="engine-panel-gear"
          aria-label="Engine settings"
          aria-expanded={showOptions}
          onClick={() => setShowOptions(!showOptions)}
        >
          <GearIcon />
        </button>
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
          <EngineStatusLoading />
        ) : (
          <EngineNotice failed={failed} />
        ))}
    </div>
  );
}
