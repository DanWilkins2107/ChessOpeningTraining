import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { useEffect, useMemo, useState } from 'react';
import { Board } from '../../../../elements/Board/Board';
import type { Exercise } from '../../../../elements/Exercise/Exercise';
import { Button } from '../../../../shared/Button/Button';
import { Side } from '../../../../shared/Side/Side';
import { linePosition } from '../../../MoveTree/elements/linePosition/linePosition';
import './ExerciseTrainer.css';

const PIECE_NAMES: Record<string, string> = {
  p: 'pawn',
  n: 'knight',
  b: 'bishop',
  r: 'rook',
  q: 'queen',
  k: 'king',
};
const REPLY_DELAY_MS = 600;

type Feedback = { tone: 'good' | 'bad' | 'hint'; text: string };
type ExerciseTrainerProps = { exercise: Exercise; onNext: () => void };

function tryMove(line: string[], move: string | PartialMove) {
  const chess = new Chess();
  for (const san of line) chess.move(san);
  return chess.move(move);
}

export function ExerciseTrainer({ exercise, onNext }: ExerciseTrainerProps) {
  const { path, side } = exercise;
  const [ply, setPly] = useState(0);
  const [feedback, setFeedback] = useState<Feedback>();
  const ownParity = side === Side.White ? 0 : 1;
  const line = useMemo(() => path.slice(0, ply), [path, ply]);
  const position = useMemo(() => linePosition(line), [line]);

  const expected = path[ply];
  const finished = expected === undefined;
  const yourTurn = !finished && ply % 2 === ownParity;
  const ownTotal = path.filter((_, i) => i % 2 === ownParity).length;
  const ownPlayed = line.filter((_, i) => i % 2 === ownParity).length;

  useEffect(() => {
    if (finished || yourTurn) return;
    const reply = setTimeout(() => setPly(ply + 1), REPLY_DELAY_MS);
    return () => clearTimeout(reply);
  }, [finished, yourTurn, ply]);

  const play = (move: PartialMove) => {
    if (!yourTurn) return;
    const played = tryMove(line, move);
    if (played?.san === expected) {
      setPly(ply + 1);
      setFeedback({ tone: 'good', text: `${expected} is right` });
    } else {
      setFeedback({
        tone: 'bad',
        text: `${played?.san ?? 'That'} isn’t your move here. Try again.`,
      });
    }
  };

  const hint = () => {
    if (expected === undefined) return;
    const piece = tryMove(line, expected)?.piece ?? 'p';
    setFeedback({ tone: 'hint', text: `Move a ${PIECE_NAMES[piece]}` });
  };

  const showMove = () => {
    if (expected === undefined) return;
    setPly(ply + 1);
    setFeedback({ tone: 'hint', text: `The move was ${expected}` });
  };

  const rows: string[][] = [];
  for (let i = 0; i < line.length; i += 2) rows.push(line.slice(i, i + 2));

  const title = yourTurn ? 'Your move' : 'Opponent’s move';

  return (
    <section aria-label="Training" className="trainer">
      <div className="trainer-board">
        <Board
          position={position}
          orientation={side}
          animatePieces
          showMoveHints
          onMove={play}
        />
      </div>
      <div className="trainer-panel">
        <div className="trainer-prompt">
          <p className="trainer-kind">
            Play the line as {side === Side.White ? 'White' : 'Black'}
          </p>
          <h1 className="trainer-title">
            {finished ? 'Line complete' : title}
          </h1>
          <p
            role="status"
            className={`trainer-feedback trainer-feedback--${finished ? 'good' : (feedback?.tone ?? 'none')}`}
          >
            {finished
              ? 'You reached the end of this line'
              : (feedback?.text ?? 'Play the move from your repertoire')}
          </p>
          <div className="trainer-progress">
            <progress
              aria-label="Your moves played"
              className="trainer-bar"
              max={ownTotal}
              value={ownPlayed}
            />
            <span>
              {ownPlayed} of {ownTotal}
            </span>
          </div>
        </div>
        <ol aria-label="Moves so far" className="trainer-moves">
          {rows.map(([white, black], i) => (
            <li key={i} className="trainer-row">
              <span className="trainer-number">{i + 1}.</span>
              <span>{white}</span>
              <span>{black}</span>
            </li>
          ))}
        </ol>
        <div className="trainer-actions">
          {finished ? (
            <Button disabled={false} onClick={onNext} autoFocus>
              Next exercise
            </Button>
          ) : (
            <>
              <Button variant="secondary" disabled={!yourTurn} onClick={hint}>
                Hint
              </Button>
              <Button
                variant="secondary"
                disabled={!yourTurn}
                onClick={showMove}
              >
                Show move
              </Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
