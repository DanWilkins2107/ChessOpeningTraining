import { useMemo, useState } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { testScore } from '../../../../../../elements/testScore/testScore';
import { KingTile } from '../../../../../../shared/KingTile/KingTile';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { otherSide } from '../../../../../../shared/otherSide/otherSide';
import rook from '../../../../../../shared/pieces/bR.svg';
import { useBoardSettings } from '../../../../../../shared/useBoardSettings/useBoardSettings';
import type { TestLine } from '../../../../../../../../supabase/functions/start-daily-test/TestLine';
import type { SavedProgress } from '../../shared/SavedProgress/SavedProgress';
import './TestResults.css';

type Result = SavedProgress['results'][number];

type Move = {
  san: string;
  // The moves on the board once this one is played.
  path: string[];
  number?: string;
  state: 'given' | 'right' | 'missed';
};

const SIDE_NAMES = { white: 'White', black: 'Black' };

function lineTitle({ type, side }: TestLine) {
  const own = SIDE_NAMES[side];
  const opponent = SIDE_NAMES[otherSide(side)];
  return {
    line: `Your moves as ${own}`,
    otherColour: `Opponent as ${opponent}`,
    split: `${opponent}'s replies`,
    ownSplit: `Your options as ${own}`,
  }[type];
}

const moveNumber = (index: number) =>
  index % 2 === 0 ? `${index / 2 + 1}.` : undefined;

const outcomeState = (result: Result, question: number) =>
  result.outcomes[question] === 'rightFirstTry' ? 'right' : 'missed';

function lineMoves(line: TestLine, result: Result): Move[] {
  const asked = 'askedMoveIndexes' in line ? line.askedMoveIndexes : [];
  const moves = line.path.map((san, index): Move => ({
    san,
    path: line.path.slice(0, index + 1),
    number: moveNumber(index),
    state: asked.includes(index)
      ? outcomeState(result, asked.indexOf(index))
      : 'given',
  }));
  if ('askedMoveIndexes' in line) return moves;
  const replies = result.correctMoves.map((san, question): Move => ({
    san,
    path: [...line.path, san],
    state: outcomeState(result, question),
  }));
  return [...moves, ...replies];
}

const missedCount = ({ outcomes }: Result) =>
  outcomes.filter((outcome) => outcome === 'wrong').length;

type TestResultsProps = { lines: TestLine[]; results: Result[] };

export function TestResults({ lines, results }: TestResultsProps) {
  const { animatePieces, showMoveHints } = useBoardSettings();
  const played = lines.map((line, i) => ({
    line,
    moves: lineMoves(line, results[i]),
    missed: missedCount(results[i]),
  }));
  const startMove = (index: number) => {
    const { moves } = played[index];
    return moves.find(({ state }) => state === 'missed') ?? moves.at(-1)!;
  };
  const firstMissed = Math.max(
    played.findIndex(({ missed }) => missed > 0),
    0,
  );
  const [open, setOpen] = useState(firstMissed);
  const [shown, setShown] = useState(() => startMove(firstMissed));
  const perfect = played.filter(({ missed }) => missed === 0).length;
  const { line } = played[open];
  const position = useMemo(
    () => linePosition(shown.path, line.startFen),
    [shown, line],
  );
  const board = (
    <Board
      position={position}
      orientation={line.side}
      animatePieces={animatePieces}
      showMoveHints={showMoveHints}
    />
  );

  return (
    <div className="test-results">
      <section className="test-results-score">
        <img src={rook} alt="" className="test-results-rook" />
        <h1 className="test-results-heading">Daily test</h1>
        <p className="test-results-percent">{testScore(results)}%</p>
        <p className="test-results-summary">
          {perfect} of {lines.length} lines without a mistake
        </p>
        <div className="test-results-segments" aria-hidden>
          {played.map(({ missed }, i) => (
            <span key={i} data-state={missed ? 'missed' : 'right'} />
          ))}
        </div>
      </section>
      <div className="test-results-board">{board}</div>
      <ol className="test-results-lines">
        {played.map(({ line, moves, missed }, i) => (
          <li key={i} className="test-results-line" data-open={i === open}>
            <button
              type="button"
              className="test-results-toggle"
              aria-expanded={i === open}
              onClick={() => {
                setOpen(i);
                setShown(startMove(i));
              }}
            >
              <KingTile
                side={
                  line.type === 'line' || line.type === 'ownSplit'
                    ? line.side
                    : otherSide(line.side)
                }
              />
              <span className="test-results-line-text">
                <span className="test-results-line-title">
                  {lineTitle(line)}
                </span>
                <span className="test-results-line-moves">
                  {line.path
                    .map((san, j) => `${moveNumber(j) ?? ''}${san}`)
                    .join(' ')}
                </span>
              </span>
              <span
                className="test-results-badge"
                data-state={missed ? 'missed' : 'right'}
              >
                {missed ? `${missed} missed` : 'Perfect'}
              </span>
            </button>
            {i === open && (
              <div className="test-results-detail">
                <div className="test-results-moves">
                  {moves.map((move, j) => (
                    <span key={j} className="test-results-move-slot">
                      {move.number && (
                        <span className="test-results-number">
                          {move.number}
                        </span>
                      )}
                      <button
                        type="button"
                        className="test-results-move"
                        data-state={move.state}
                        aria-pressed={
                          move.path.join(' ') === shown.path.join(' ')
                        }
                        onClick={() => setShown(move)}
                      >
                        {move.san}
                        {move.state === 'right' && ' ✓'}
                        {move.state === 'missed' && ' ✗'}
                      </button>
                    </span>
                  ))}
                </div>
                <div className="test-results-inline-board">{board}</div>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
