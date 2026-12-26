import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Board } from '../../elements/Board/Board';
import { Button } from '../../shared/Button/Button';
import type { ExercisePlay } from '../../shared/ExercisePlay/ExercisePlay';
import { LineFeedback } from '../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../shared/LineFeedback/LineFeedback';
import { linePosition } from '../../shared/linePosition/linePosition';
import { MovesSoFar } from '../../shared/MovesSoFar/MovesSoFar';
import { otherSide } from '../../shared/otherSide/otherSide';
import { PlayLayout } from '../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../shared/PlayProgress/PlayProgress';
import { PromptTitle } from '../../shared/PromptTitle/PromptTitle';
import { Side } from '../../shared/Side/Side';
import { FoundMoves } from './elements/FoundMoves';
import { NothingToTrain } from './elements/NothingToTrain';
import { STUB_NAMES } from './elements/stubExercises';
import type { StubName } from './elements/stubExercises';
import { useStubSession } from './elements/useStubSession';
import './page.css';

// Prototype: ?exercise=line|split|own|other|none picks the stub to open on.
export function TrainSession() {
  const [params] = useSearchParams();
  const asked = params.get('exercise');
  if (asked === 'none') return <NothingToTrain />;
  return (
    <Session first={STUB_NAMES.find((name) => name === asked) ?? 'line'} />
  );
}

const promptFor = ({ type, side }: ExercisePlay, total: number) => {
  const asked = type === 'line' || type === 'ownSplit' ? side : otherSide(side);
  const name = asked === Side.White ? 'White' : 'Black';
  switch (type) {
    case 'split':
      return {
        side: asked,
        heading: `Find ${total} replies`,
        detail: `${name}'s moves in your repertoire`,
        idle: `What can ${name} play here?`,
        done: 'Split complete',
      };
    case 'ownSplit':
      return {
        side: asked,
        heading: `Find your ${total} moves`,
        detail: `Your moves as ${name} here`,
        idle: 'Which moves do you play here?',
        done: 'Split complete',
      };
    case 'otherColour':
      return {
        side: asked,
        heading: "Opponent's move",
        detail: `Play the line as ${name}`,
        idle: `What does ${name} play here?`,
        done: 'Line complete',
      };
    case 'line':
      return {
        side: asked,
        heading: 'Your move',
        detail: `Play the line as ${name}`,
        idle: 'Play the move from your repertoire.',
        done: 'Line complete',
      };
  }
};

function Session({ first }: { first: StubName }) {
  const session = useStubSession(first);
  const { play, results, moves, complete, trained } = session;
  const position = useMemo(() => linePosition(moves), [moves]);
  const isSplit = play.type === 'split' || play.type === 'ownSplit';
  const prompt = promptFor(play, play.toPlay.length + play.done.length);
  const right = results.filter(({ correct }) => correct).length;
  const feedback: LineFeedbackProps = complete
    ? {
        tone: right === results.length ? 'right' : 'idle',
        text: `${prompt.done}: ${right} of ${results.length} right`,
      }
    : (session.feedback ?? { tone: 'idle', text: prompt.idle });
  const showLabel =
    isSplit && play.toPlay.length > 1 ? 'Show moves' : 'Show move';

  return (
    <PlayLayout
      progress={
        <PlayProgress
          tone="accent"
          heading="Training"
          count={`${trained} ${trained === 1 ? 'move' : 'moves'} trained`}
        />
      }
      board={
        <Board
          position={position}
          orientation={play.side}
          animatePieces
          showMoveHints
          onMove={session.onMove}
        />
      }
      prompt={
        <>
          <PromptTitle
            side={prompt.side}
            heading={prompt.heading}
            detail={prompt.detail}
          />
          <MovesSoFar moves={moves} asking={session.asking} />
          {isSplit && (
            <FoundMoves results={results} left={play.toPlay.length} />
          )}
          <LineFeedback tone={feedback.tone} text={feedback.text} />
          <Button
            variant={complete ? 'primary' : 'secondary'}
            disabled={false}
            aria-disabled={!complete && !session.asking}
            onClick={complete ? session.next : session.showMove}
          >
            {complete ? 'Next exercise' : showLabel}
          </Button>
        </>
      }
    />
  );
}
