import { useMemo, useState } from 'react';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../../elements/Board/Board';
import { Button } from '../../../shared/Button/Button';
import { MovesSoFar } from '../../../shared/MovesSoFar/MovesSoFar';
import { NameInput } from '../../../shared/NameInput/NameInput';
import { PlayLayout } from '../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../shared/PlayProgress/PlayProgress';
import { PromptTitle } from '../../../shared/PromptTitle/PromptTitle';
import { Side } from '../../../shared/Side/Side';
import { linePosition } from '../../../shared/linePosition/linePosition';
import { otherSide } from '../../../shared/otherSide/otherSide';
import blackKing from '../../../shared/pieces/bK.svg';
import whiteKing from '../../../shared/pieces/wK.svg';
import { treeOf } from './starterOpenings';
import { HomeWithTree, Train, isOwn, sanOf } from './parts';

const OWN_MOVES = 3;
// Prototype data: the real thing would ask the opening book.
const FIRST_MOVES = ['e4', 'd4', 'Nf3', 'c4'];
const REPLIES = 'e5 c5 d5 Nc6 Nf6 Bc5 e6 d6 Nf3 Nc3 d4 Bc4 c3 Bf4 g6'.split(
  ' ',
);

function promptFor(own: number, mine: boolean) {
  if (own >= OWN_MOVES)
    return {
      heading: "That's your first line",
      detail: 'Now see if you can remember it',
    };
  if (!mine)
    return {
      heading: 'What might they play?',
      detail: 'Pick one, or play it on the board',
    };
  return {
    heading: own === 0 ? 'Play your first move' : 'And your answer?',
    detail: 'Move a piece on the board',
  };
}

// C: no forms or menus. Make one line on the board, then play it from memory.
export function FirstLine() {
  const [side, setSide] = useState<Side>();
  const [line, setLine] = useState<string[]>([]);
  const [page, setPage] = useState<'build' | 'train' | 'home'>('build');
  const [name, setName] = useState('');
  const position = useMemo(() => linePosition(line), [line]);

  if (!side)
    return (
      <div className="guide-choose">
        <h1>Which side first?</h1>
        <p>You'll make a short opening line, then play it from memory.</p>
        <div className="guide-choose-sides">
          <button onClick={() => setSide(Side.White)}>
            <img src={whiteKing} alt="" />
            White
          </button>
          <button onClick={() => setSide(Side.Black)}>
            <img src={blackKing} alt="" />
            Black
          </button>
        </div>
      </div>
    );

  const moves = treeOf([line]);
  if (page === 'home') return <HomeWithTree tree={{ name, side, moves }} />;
  if (page === 'train')
    return (
      <Train
        tree={{ name: 'Play your line from memory', side, moves }}
        done={
          <form
            className="guide-actions"
            onSubmit={(event) => {
              event.preventDefault();
              setPage('home');
            }}
          >
            <p>That's how training works. Name this opening to keep it.</p>
            <NameInput
              label="Opening name"
              value={name}
              onChange={setName}
              onCancel={() => {}}
            />
            <Button disabled={name.trim() === ''}>Save to my repertoire</Button>
          </form>
        }
      />
    );

  const own = line.filter((_, i) => isOwn(i, side)).length;
  const finished = own >= OWN_MOVES;
  const mine = isOwn(line.length, side);
  const play = (move: PartialMove | string) => {
    const san = finished ? undefined : sanOf(line, move);
    if (san) setLine([...line, san]);
  };
  const replies = (line.length === 0 ? FIRST_MOVES : REPLIES)
    .filter((san) => sanOf(line, san))
    .slice(0, 4);

  return (
    <PlayLayout
      progress={
        <PlayProgress
          tone="ink"
          heading="Your first line"
          count={`${own} of ${OWN_MOVES} moves`}
          bar={{ label: 'Moves made', done: own, total: OWN_MOVES }}
        />
      }
      board={
        <Board
          position={position}
          orientation={side}
          animatePieces
          showMoveHints
          onMove={play}
        />
      }
      prompt={
        <>
          <PromptTitle
            side={finished || mine ? side : otherSide(side)}
            {...promptFor(own, mine)}
          />
          <MovesSoFar moves={line} asking={!finished} />
          {!finished && !mine && (
            <div className="guide-replies">
              {replies.map((san) => (
                <button key={san} onClick={() => play(san)}>
                  {san}
                </button>
              ))}
            </div>
          )}
          <div className="guide-actions">
            {finished && (
              <Button disabled={false} onClick={() => setPage('train')}>
                Play it from memory
              </Button>
            )}
            {line.length > 0 && (
              <Button
                disabled={false}
                variant="secondary"
                onClick={() => setLine(line.slice(0, -1))}
              >
                Take back
              </Button>
            )}
          </div>
        </>
      }
    />
  );
}
