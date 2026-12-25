import type { Engine } from '../../shared/Engine/Engine';
import { EngineLines } from './elements/EngineLines/EngineLines';
import { EngineStatus } from './elements/EngineStatus/EngineStatus';
import './EnginePanel.css';

type EnginePanelProps = {
  fen: string;
  engine: Engine;
  onHoverLine: (index: number | undefined) => void;
};

export function EnginePanel({ fen, engine, onHoverLine }: EnginePanelProps) {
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
      </div>
      {settings.on && !searching && lines.length === 0 && (
        <p className="engine-panel-empty">No legal moves: the game is over.</p>
      )}
      {settings.on && lines.length > 0 && (
        <>
          <EngineStatus
            score={lines[0].score}
            depth={depth}
            maxDepth={settings.maxDepth}
            searching={searching}
          />
          <EngineLines fen={fen} lines={lines} onHoverLine={onHoverLine} />
        </>
      )}
    </div>
  );
}
