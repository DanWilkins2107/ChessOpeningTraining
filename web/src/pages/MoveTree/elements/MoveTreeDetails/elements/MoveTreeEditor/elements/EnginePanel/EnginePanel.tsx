import type { Engine } from '../../shared/Engine/Engine';
import { EngineNotice } from './elements/EngineNotice/EngineNotice';
import { EngineStatus } from './elements/EngineStatus/EngineStatus';
import './EnginePanel.css';

export function EnginePanel({ engine }: { engine: Engine }) {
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
        <span className="engine-panel-name">Stockfish 17.1</span>
      </div>
      {settings.on && !searching && lines.length === 0 && (
        <EngineNotice failed={failed} />
      )}
      {settings.on && lines.length > 0 && (
        <EngineStatus
          score={lines[0].score}
          depth={depth}
          maxDepth={settings.maxDepth}
          searching={searching}
        />
      )}
    </div>
  );
}
