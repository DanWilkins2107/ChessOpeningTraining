import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../../elements/Board/Board';
import { Button } from '../../../shared/Button/Button';
import { LineFeedback } from '../../../shared/LineFeedback/LineFeedback';
import { linePosition } from '../../../shared/linePosition/linePosition';
import { PlayLayout } from '../../../shared/PlayLayout/PlayLayout';
import { PromptTitle } from '../../../shared/PromptTitle/PromptTitle';
import { MoveArrows } from '../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/MoveArrows/MoveArrows';
import { MoveList } from '../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/MoveList/MoveList';
import { sideToMove, treeOf } from './trees';
import type { StarterTree } from './trees';

const REPLY_MS = 900;

const splitPly = ([first, second]: string[][]) =>
  first.findIndex((san, i) => san !== second[i]);

type BuildProps = { tree: StarterTree; onNext: () => void };

export function Build({ tree, onNext }: BuildProps) {
  const [lineAt, setLineAt] = useState(0);
  const [ply, setPly] = useState(0);
  const [wrong, setWrong] = useState(false);
  const line = tree.lines[lineAt];
  const moves = useMemo(() => line.slice(0, ply), [line, ply]);
  const position = useMemo(
    () => linePosition(moves, tree.startFen),
    [moves, tree],
  );
  const lineDone = ply === line.length;
  const done = lineDone && lineAt === tree.lines.length - 1;
  const yours = !lineDone && sideToMove(ply) === tree.side;
  // The second line waits here, so they can read why the tree splits.
  const splitting = lineAt > 0 && ply === splitPly(tree.lines);

  useEffect(() => {
    if (yours || lineDone || splitting) return;
    const timer = setTimeout(() => setPly(ply + 1), REPLY_MS);
    return () => clearTimeout(timer);
  }, [yours, lineDone, splitting, ply]);

  const next = line[ply];
  const play = () => {
    setWrong(false);
    setPly(ply + 1);
  };
  const onMove = (move: PartialMove) => {
    if (!yours) return;
    if (new Chess(position.value).move(move)?.san === next) play();
    else setWrong(true);
  };

  const text = () => {
    if (done)
      return {
        heading: 'Your tree is ready',
        say: 'Two lines in. Now let’s make them stick.',
      };
    if (lineDone)
      return {
        heading: 'First line done',
        say: 'They won’t always reply the same way, so let’s add another.',
      };
    if (splitting)
      return {
        heading: `What if they play ${next}?`,
        say: 'Your tree splits here: each reply gets its own branch.',
      };
    if (yours)
      return {
        heading: `Play ${next}`,
        say:
          tree.notes[[...moves, next].join(' ')] ??
          'Follow the arrow to add it to your tree.',
      };
    return { heading: 'Their reply', say: `They play ${next}.` };
  };
  const { heading, say } = text();
  const feedback = wrong
    ? ({ tone: 'wrong', text: `Follow the arrow: play ${next}` } as const)
    : ({ tone: done ? 'right' : 'idle', text: say } as const);

  const action = () => {
    if (done)
      return (
        <Button disabled={false} onClick={onNext}>
          Start training
        </Button>
      );
    if (lineDone)
      return (
        <Button
          disabled={false}
          onClick={() => {
            setLineAt(lineAt + 1);
            setPly(splitPly(tree.lines));
          }}
        >
          Add another reply
        </Button>
      );
    if (splitting)
      return (
        <Button disabled={false} onClick={play}>
          {`Play ${next} for them`}
        </Button>
      );
    return (
      <Button
        variant="secondary"
        disabled={false}
        aria-disabled={!yours}
        onClick={() => yours && play()}
      >
        Play it for me
      </Button>
    );
  };

  return (
    <div className="gs-play gs-build">
      <h1 className="gs-hidden">Build your move tree</h1>
      <PlayLayout
        progress={null}
        board={
          <Board
            position={position}
            orientation={tree.side}
            animatePieces
            showMoveHints
            onMove={onMove}
          >
            {yours && (
              <MoveArrows
                fen={position.value}
                lines={[{ score: { centipawns: 0 }, moves: [next] }]}
                hoveredLine={0}
                orientation={tree.side}
              />
            )}
          </Board>
        }
        prompt={
          <>
            <PromptTitle
              side={lineDone ? tree.side : sideToMove(ply)}
              heading={heading}
              detail={tree.name}
            />
            <LineFeedback tone={feedback.tone} text={feedback.text} />
            <div className="gs-tree-so-far">
              {moves.length === 0 ? (
                <p className="gs-muted">Your moves will appear here.</p>
              ) : (
                <MoveList
                  state={{
                    tree: treeOf([...tree.lines.slice(0, lineAt), moves]),
                    path: moves,
                    ply,
                  }}
                  setState={() => {}}
                  onEditComment={() => {}}
                />
              )}
            </div>
            {action()}
          </>
        }
      />
    </div>
  );
}
