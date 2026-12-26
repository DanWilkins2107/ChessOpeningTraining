import { useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { Link } from 'react-router-dom';
import { Board } from '../../../elements/Board/Board';
import { LineFeedback } from '../../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../../shared/LineFeedback/LineFeedback';
import { linePosition } from '../../../shared/linePosition/linePosition';
import { MovesSoFar } from '../../../shared/MovesSoFar/MovesSoFar';
import { PlayLayout } from '../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../shared/PlayProgress/PlayProgress';
import { PromptTitle } from '../../../shared/PromptTitle/PromptTitle';
import { Side } from '../../../shared/Side/Side';
import { SIGN_IN_ROUTE_PATH } from '../../(auth)/sign-in/router.constants';
import { SaveForm } from '../shared/SaveForm';

const LINE = [
  { san: 'e4', say: 'Play e4: king’s pawn, two squares.' },
  { san: 'e5' },
  { san: 'Nf3', say: 'Play Nf3: knight out, attacking their pawn.' },
  { san: 'Nc6' },
  { san: 'Bc4', say: 'Play Bc4: bishop out, aimed at f7.' },
  { san: 'Bc5' },
  { san: 'c3', say: 'Play c3: pawn up one, ready for d4.' },
];
const MOVES = LINE.map(({ san }) => san);
const TOTAL = 4;
const ROUND_HEADING = {
  learn: 'Learn it',
  recall: 'From memory',
  done: 'Learnt',
};

export function PlayFirst() {
  const [round, setRound] = useState<keyof typeof ROUND_HEADING>('learn');
  const [ply, setPly] = useState(0);
  const [feedback, setFeedback] = useState<LineFeedbackProps>();
  const moves = useMemo(() => MOVES.slice(0, ply), [ply]);
  const position = useMemo(() => linePosition(moves), [moves]);
  const asking = round !== 'done' && ply % 2 === 0;

  const play = (move: PartialMove) => {
    if (!asking) return;
    const chess = new Chess();
    for (const san of moves) chess.move(san);
    const { san } = chess.move(move)!;
    if (san !== MOVES[ply]) {
      setFeedback({
        tone: 'wrong',
        text:
          round === 'learn'
            ? `That was ${san}. Try ${MOVES[ply]}.`
            : 'Not that one, try again',
      });
      return;
    }
    setFeedback({ tone: 'right', text: 'Correct' });
    setPly(ply + 1);
    const last = ply === LINE.length - 1;
    setTimeout(
      () => {
        setFeedback(undefined);
        if (!last) setPly(ply + 2);
        else if (round === 'recall') setRound('done');
        else {
          setRound('recall');
          setPly(0);
        }
      },
      last ? 1200 : 600,
    );
  };

  const done = Math.ceil(ply / 2);
  const idle: LineFeedbackProps = {
    tone: 'idle',
    text:
      round === 'learn'
        ? (LINE[ply]?.say ?? 'They reply…')
        : 'Now from memory. What do you play?',
  };

  return (
    <div className="play-first">
      <h1 className="landing-title-small">
        {round === 'done'
          ? 'You know the first four moves of the Italian Game'
          : 'Learn your first opening now'}
      </h1>
      <PlayLayout
        progress={
          <PlayProgress
            tone="accent"
            heading={ROUND_HEADING[round]}
            count={`${done} of ${TOTAL} moves`}
            bar={{ label: 'Moves played', done, total: TOTAL }}
          />
        }
        board={
          <Board
            position={position}
            orientation={Side.White}
            animatePieces
            showMoveHints
            onMove={round === 'done' ? undefined : play}
          />
        }
        prompt={
          round === 'done' ? (
            <SaveForm
              heading="Now keep it"
              lead="Sign up to save the Italian Game to your repertoire. We’ll test you on it tomorrow."
              action="Sign up and save it"
              kept="The Italian Game will be in your repertoire."
            />
          ) : (
            <>
              <PromptTitle
                side={Side.White}
                heading="You’re White"
                detail="Italian Game"
              />
              <LineFeedback {...(feedback ?? idle)} />
              <MovesSoFar moves={moves} asking={asking} />
              <p className="landing-aside">
                Chess Opening Training helps you build a repertoire and remember
                it. Have an account?{' '}
                <Link to={SIGN_IN_ROUTE_PATH}>Sign in</Link>
              </p>
            </>
          )
        }
      />
    </div>
  );
}
