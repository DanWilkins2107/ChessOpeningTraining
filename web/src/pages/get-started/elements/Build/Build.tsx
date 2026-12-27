import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../../../elements/Board/Board';
import { Button } from '../../../../shared/Button/Button';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { mapMovesToLineArray } from '../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { PlayLayout } from '../../../../shared/PlayLayout/PlayLayout';
import { PromptTitle } from '../../../../shared/PromptTitle/PromptTitle';
import { Side } from '../../../../shared/Side/Side';
import { MoveArrows } from '../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/MoveArrows/MoveArrows';
import { MoveList } from '../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/MoveList/MoveList';
import type { ReadyMadeMoveTree } from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import './Build.css';

const REPLY_MS = 900;
// Longer, so they can read why the tree splits.
const SPLIT_MS = 2200;

type BuildProps = { tree: ReadyMadeMoveTree; onNext: () => void };

const splitPly = (line: string[], previous: string[]) =>
  line.findIndex((san, i) => san !== previous[i]);

const commentOn = (nodes: MoveNode[], line: string[]): string | undefined => {
  const node = nodes.find(({ san }) => san === line[0]);
  return line.length > 1
    ? commentOn(node?.children ?? [], line.slice(1))
    : node?.comment;
};

function treeSoFar(lines: string[][]): MoveNode[] {
  const roots: MoveNode[] = [];
  for (const line of lines) {
    let nodes = roots;
    for (const san of line) {
      let node = nodes.find((each) => each.san === san);
      if (!node) nodes.push((node = { san, children: [] }));
      nodes = node.children;
    }
  }
  return roots;
}

export function Build({ tree, onNext }: BuildProps) {
  const lines = useMemo(() => mapMovesToLineArray(tree.moves), [tree]);
  const [lineAt, setLineAt] = useState(0);
  const [ply, setPly] = useState(0);
  const [wrong, setWrong] = useState(false);
  const line = lines[lineAt];
  const moves = useMemo(() => line.slice(0, ply), [line, ply]);
  const position = useMemo(
    () => linePosition(moves, tree.startFen),
    [moves, tree],
  );
  const next = line[ply];
  const toMove = position.value.split(' ')[1] === 'w' ? Side.White : Side.Black;
  const lineDone = ply === line.length;
  const done = lineDone && lineAt === lines.length - 1;
  const yours = !lineDone && toMove === tree.side;
  const splitting = lineAt > 0 && ply === splitPly(line, lines[lineAt - 1]);

  useEffect(() => {
    if (yours || lineDone) return;
    const timer = setTimeout(
      () => setPly(ply + 1),
      splitting ? SPLIT_MS : REPLY_MS,
    );
    return () => clearTimeout(timer);
  }, [yours, lineDone, splitting, ply]);

  const play = () => {
    setWrong(false);
    setPly(ply + 1);
  };
  const onMove = (move: PartialMove) => {
    if (!yours) return;
    if (new Chess(position.value).move(move)?.san === next) play();
    else setWrong(true);
  };
  const addLine = () => {
    setLineAt(lineAt + 1);
    setPly(splitPly(lines[lineAt + 1], line));
  };

  const heading = () => {
    if (done) return 'Your move tree is ready';
    if (lineDone) return lineAt === 0 ? 'First line added' : 'Line added';
    if (yours) return `Play ${next}`;
    return splitting ? `What if they play ${next}?` : `They play ${next}`;
  };
  const why = yours ? commentOn(tree.moves, [...moves, next]) : undefined;

  const action = () => {
    if (done)
      return (
        <Button disabled={false} onClick={onNext}>
          Start training
        </Button>
      );
    if (lineDone)
      return (
        <Button disabled={false} onClick={addLine}>
          Add another reply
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
    <div className="build">
      <h1 className="build-title">Build your move tree</h1>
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
              side={lineDone ? tree.side : toMove}
              heading={heading()}
              detail={`${tree.name} · line ${lineAt + 1} of ${lines.length}`}
            />
            <p className="build-why" data-wrong={wrong} role="status">
              {wrong ? 'Not that one. Follow the arrow.' : why}
            </p>
            <div className="build-tree">
              <MoveList
                state={{
                  tree: treeSoFar([...lines.slice(0, lineAt), moves]),
                  path: moves,
                  ply,
                }}
                setState={() => {}}
              />
            </div>
            {action()}
          </>
        }
      />
    </div>
  );
}
