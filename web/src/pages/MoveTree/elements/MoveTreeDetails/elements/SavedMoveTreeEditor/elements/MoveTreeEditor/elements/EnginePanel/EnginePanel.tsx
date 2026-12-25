import { useState } from 'react';
import type { Engine } from '../../shared/Engine/Engine';
import { EngineOptions } from './elements/EngineOptions/EngineOptions';
import { EngineStatus } from './elements/EngineStatus/EngineStatus';
import { GearIcon } from './elements/GearIcon/GearIcon';
import './EnginePanel.css';

export function EnginePanel({ engine }: { engine: Engine }) {
  const [showOptions, setShowOptions] = useState(false);
  const { settings, changeSettings, depth, searching, lines } = engine;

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
        <span className="engine-panel-name">Stockfish 17.1</span>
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
          <EngineStatus
            score={lines[0].score}
            depth={depth}
            maxDepth={settings.maxDepth}
            searching={searching}
          />
        ) : (
          !searching && (
            <p className="engine-panel-empty">
              No legal moves: the game is over.
            </p>
          )
        ))}
    </div>
  );
}
