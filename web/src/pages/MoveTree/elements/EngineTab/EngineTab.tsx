import { Fragment, useState } from 'react';
import {
  ENGINE_BUILD,
  ENGINE_NAME,
  formatScore,
  whiteShare,
  type EngineSettings,
  type EngineState,
  type Score,
} from './stubEngine';
import './EngineTab.css';

type EngineTabProps = {
  fen: string;
  engine: EngineState;
  onHoverLine: (index: number | undefined) => void;
};

export function EngineTab({ fen, engine, onHoverLine }: EngineTabProps) {
  const [showSettings, setShowSettings] = useState(false);
  const { settings, setSettings } = engine;
  const whiteToMove = fen.split(' ')[1] === 'w';
  const fullMove = Number(fen.split(' ')[5]);
  const best = engine.lines[0];
  const set = (patch: Partial<EngineSettings>) =>
    setSettings({ ...settings, ...patch });

  return (
    <div className="engine">
      <div className="engine-head">
        <label className="engine-switch" title="Turn the engine on or off">
          <input
            type="checkbox"
            role="switch"
            aria-label="Engine"
            checked={settings.on}
            onChange={(e) => set({ on: e.target.checked })}
          />
          <span className="engine-switch-track" aria-hidden />
        </label>
        <div className="engine-id">
          <span className="engine-name">{ENGINE_NAME}</span>
          <span className="engine-build">{ENGINE_BUILD}</span>
        </div>
        <button
          type="button"
          className="engine-gear"
          aria-label="Engine settings"
          aria-expanded={showSettings}
          onClick={() => setShowSettings((s) => !s)}
        >
          <GearIcon />
        </button>
      </div>

      {showSettings && <Settings settings={settings} set={set} />}

      {settings.on && best !== undefined && (
        <div className="engine-status">
          <span
            className={
              isWhiteAhead(best.score)
                ? 'engine-big-score engine-big-score--white'
                : 'engine-big-score engine-big-score--black'
            }
          >
            {formatScore(best.score)}
          </span>
          <div className="engine-progress">
            <div className="engine-progress-text">
              <span>
                Depth <strong>{engine.depth}</strong>
                {settings.maxDepth !== null && `/${settings.maxDepth}`}
              </span>
              <span>
                {engine.searching
                  ? `${(engine.nps / 1e6).toFixed(1)}M nodes/s`
                  : 'Done'}
              </span>
            </div>
            <div className="engine-progress-track">
              <div
                className={
                  engine.searching
                    ? 'engine-progress-fill engine-progress-fill--live'
                    : 'engine-progress-fill'
                }
                style={{
                  width: `${settings.maxDepth === null ? 100 : (100 * engine.depth) / settings.maxDepth}%`,
                }}
              />
            </div>
          </div>
        </div>
      )}

      {!settings.on ? (
        <p className="engine-empty">
          Engine off. Switch it on to analyse this position.
        </p>
      ) : best === undefined ? (
        <p className="engine-empty">No legal moves: the game is over.</p>
      ) : (
        <table
          className="engine-lines"
          onMouseLeave={() => onHoverLine(undefined)}
        >
          <tbody>
            {engine.lines.map((line, i) => (
              <tr
                key={i}
                className="engine-line"
                onMouseEnter={() => onHoverLine(i)}
              >
                <td
                  className={
                    isWhiteAhead(line.score)
                      ? 'engine-line-score engine-line-score--white'
                      : 'engine-line-score engine-line-score--black'
                  }
                >
                  {formatScore(line.score)}
                </td>
                <td className="engine-line-moves">
                  {pgn(line.moves, whiteToMove, fullMove)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function Settings({
  settings,
  set,
}: {
  settings: EngineSettings;
  set: (patch: Partial<EngineSettings>) => void;
}) {
  return (
    <div className="engine-settings">
      <Choice
        label="Lines"
        options={[1, 2, 3, 4, 5]}
        value={settings.lines}
        onChange={(lines) => set({ lines })}
      />
      <Choice
        label="Depth"
        options={[20, 30, 40, null]}
        value={settings.maxDepth}
        format={(d) => (d === null ? '∞' : String(d))}
        onChange={(maxDepth) => set({ maxDepth })}
      />
      <Choice
        label="Memory"
        options={[16, 64, 256]}
        value={settings.hashMb}
        format={(mb) => `${mb} MB`}
        onChange={(hashMb) => set({ hashMb })}
      />
    </div>
  );
}

function Choice<T>({
  label,
  options,
  value,
  format = String,
  onChange,
}: {
  label: string;
  options: T[];
  value: T;
  format?: (v: T) => string;
  onChange: (v: T) => void;
}) {
  return (
    <div className="engine-setting" role="radiogroup" aria-label={label}>
      <span className="engine-setting-label">{label}</span>
      <div className="engine-setting-options">
        {options.map((o) => (
          <button
            key={String(o)}
            type="button"
            role="radio"
            aria-checked={o === value}
            className="engine-setting-option"
            onClick={() => onChange(o)}
          >
            {format(o)}
          </button>
        ))}
      </div>
    </div>
  );
}

export function EvalBar({
  score,
  orientation,
}: {
  score: Score | undefined;
  orientation: 'white' | 'black';
}) {
  const share = score === undefined ? 50 : whiteShare(score);
  return (
    <div
      className={`eval-bar eval-bar--${orientation}`}
      role="meter"
      aria-label="Evaluation"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={share}
    >
      <div className="eval-bar-white" style={{ height: `${share}%` }} />
      <div className="eval-bar-mid" />
      {score !== undefined && (
        <span
          className={
            isWhiteAhead(score)
              ? 'eval-bar-label eval-bar-label--white'
              : 'eval-bar-label eval-bar-label--black'
          }
        >
          {formatScore(score).replace('+', '')}
        </span>
      )}
    </div>
  );
}

export function MoveArrow({
  from,
  to,
  orientation,
}: {
  from: string;
  to: string;
  orientation: 'white' | 'black';
}) {
  const centre = (sq: string) => {
    const file = sq.charCodeAt(0) - 97;
    const rank = Number(sq[1]) - 1;
    return orientation === 'white'
      ? { x: file + 0.5, y: 7.5 - rank }
      : { x: 7.5 - file, y: rank + 0.5 };
  };
  const a = centre(from);
  const b = centre(to);
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  const ux = (b.x - a.x) / len;
  const uy = (b.y - a.y) / len;
  const end = { x: b.x - ux * 0.35, y: b.y - uy * 0.35 };
  return (
    <svg className="move-arrow" viewBox="0 0 8 8" aria-hidden>
      <defs>
        <marker
          id="engine-arrowhead"
          markerWidth="3"
          markerHeight="3"
          refX="1.2"
          refY="1.5"
          orient="auto"
        >
          <path d="M0,0 L3,1.5 L0,3 z" fill="currentColor" />
        </marker>
      </defs>
      <line
        x1={a.x}
        y1={a.y}
        x2={end.x}
        y2={end.y}
        stroke="currentColor"
        strokeWidth="0.18"
        strokeLinecap="round"
        markerEnd="url(#engine-arrowhead)"
      />
    </svg>
  );
}

function isWhiteAhead(score: Score) {
  return typeof score === 'number' ? score >= 0 : score.mate > 0;
}

function GearIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path
        fill="currentColor"
        d="M19.14 12.94a7.07 7.07 0 0 0 0-1.88l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7 7 0 0 0-1.63-.94l-.36-2.54a.5.5 0 0 0-.5-.42h-3.84a.5.5 0 0 0-.5.42l-.36 2.54a7 7 0 0 0-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 8.84a.5.5 0 0 0 .12.64l2.03 1.58a7.07 7.07 0 0 0 0 1.88l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .6.22l2.39-.96c.5.38 1.05.7 1.63.94l.36 2.54a.5.5 0 0 0 .5.42h3.84a.5.5 0 0 0 .5-.42l.36-2.54a7 7 0 0 0 1.63-.94l2.39.96a.5.5 0 0 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z"
      />
    </svg>
  );
}

function pgn(moves: string[], whiteToMove: boolean, fullMove: number) {
  return moves.map((san, i) => {
    const white = whiteToMove ? i % 2 === 0 : i % 2 === 1;
    const n = fullMove + Math.floor((i + (whiteToMove ? 0 : 1)) / 2);
    const prefix = white ? `${n}.` : i === 0 ? `${n}…` : '';
    return (
      <Fragment key={i}>
        <span className="engine-move">
          {prefix && <span className="engine-move-number">{prefix}</span>}
          <span
            className={
              i === 0
                ? 'engine-move-san engine-move-san--first'
                : 'engine-move-san'
            }
          >
            {san}
          </span>
        </span>{' '}
      </Fragment>
    );
  });
}
