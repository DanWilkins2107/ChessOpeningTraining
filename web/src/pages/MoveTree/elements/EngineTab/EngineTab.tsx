import { useEffect, useState } from 'react';
import { stubLines, type EngineLine } from './stubEngine';
import './EngineTab.css';

const MAX_DEPTH = 24;

export function EngineTab({ fen }: { fen: string }) {
  const [on, setOn] = useState(true);
  const [depth, setDepth] = useState(1);

  useEffect(() => {
    setDepth(1);
    if (!on) return;
    const timer = setInterval(
      () => setDepth((d) => (d >= MAX_DEPTH ? d : d + 1)),
      120,
    );
    return () => clearInterval(timer);
  }, [fen, on]);

  const whiteToMove = fen.split(' ')[1] === 'w';
  const fullMove = Number(fen.split(' ')[5]);
  // Scores are from white's side, like most GUIs.
  const lines = stubLines(fen).map((line) => ({
    ...line,
    score:
      typeof line.score === 'number' && !whiteToMove ? -line.score : line.score,
  }));
  const best = lines[0];

  return (
    <div className="engine-tab">
      <div className="engine-tab-header">
        <label className="engine-switch">
          <input
            type="checkbox"
            role="switch"
            checked={on}
            onChange={(e) => setOn(e.target.checked)}
          />
          <span className="engine-switch-track" aria-hidden />
          <span>Stockfish</span>
        </label>
        {on && (
          <span className="engine-tab-depth">
            {depth < MAX_DEPTH && <span className="engine-tab-thinking" />}
            Depth {depth}
          </span>
        )}
      </div>

      {!on ? (
        <div className="engine-tab-off">
          <p className="engine-tab-off-title">Engine is off</p>
          <p className="engine-tab-off-hint">
            Turn it on to see the evaluation and best lines.
          </p>
        </div>
      ) : best === undefined ? (
        <div className="engine-tab-off">
          <p className="engine-tab-off-title">Game over</p>
        </div>
      ) : (
        <>
          <EvalSummary score={best.score} />
          <ol className="engine-lines" aria-label="Best lines">
            {lines.map((line, i) => (
              <li key={i} className="engine-line">
                <ScoreChip score={line.score} />
                <span className="engine-line-moves">
                  {pgn(line.moves, whiteToMove, fullMove)}
                </span>
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}

function formatScore(score: EngineLine['score']) {
  if (typeof score !== 'number') return `#${score.mate}`;
  return `${score > 0 ? '+' : ''}${score.toFixed(2)}`;
}

function whiteShare(score: EngineLine['score']) {
  if (typeof score !== 'number') return score.mate > 0 ? 100 : 0;
  return 50 + 50 * (2 / (1 + Math.exp(-0.4 * score)) - 1);
}

function EvalSummary({ score }: { score: EngineLine['score'] }) {
  return (
    <div className="engine-eval">
      <span className="engine-eval-score">{formatScore(score)}</span>
      <div
        className="engine-eval-bar"
        role="meter"
        aria-label="Evaluation"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={whiteShare(score)}
      >
        <div
          className="engine-eval-bar-white"
          style={{ width: `${whiteShare(score)}%` }}
        />
        <div className="engine-eval-bar-mid" />
      </div>
    </div>
  );
}

function ScoreChip({ score }: { score: EngineLine['score'] }) {
  const forWhite = typeof score === 'number' ? score >= 0 : score.mate > 0;
  return (
    <span
      className={
        forWhite
          ? 'engine-chip engine-chip--white'
          : 'engine-chip engine-chip--black'
      }
    >
      {formatScore(score)}
    </span>
  );
}

function pgn(moves: string[], whiteToMove: boolean, fullMove: number) {
  return moves.map((san, i) => {
    const white = whiteToMove ? i % 2 === 0 : i % 2 === 1;
    const n = fullMove + Math.floor((i + (whiteToMove ? 0 : 1)) / 2);
    const prefix = white ? `${n}. ` : i === 0 ? `${n}... ` : '';
    return (
      <span
        key={i}
        className={
          i === 0
            ? 'engine-line-move engine-line-move--first'
            : 'engine-line-move'
        }
      >
        {prefix && <span className="engine-line-number">{prefix}</span>}
        {san}{' '}
      </span>
    );
  });
}
