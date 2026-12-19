import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { useEffect, useState } from 'react';
import { Board } from '../../../../elements/Board/Board';
import type { MoveNode } from '../../../../elements/MoveNode/MoveNode';
import { playMove } from '../../../../elements/playMove/playMove';
import { MoveTreeLayout } from '../MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';
import { MoveList } from './MoveList';

// A resolved thenable React reads straight away, so moving doesn't flash the board's spinner.
const positions = new Map<string, Promise<string>>();
function positionFor(line: string[]) {
  const chess = new Chess();
  line.forEach((san) => chess.move(san));
  const fen = chess.fen();
  let promise = positions.get(fen);
  if (!promise) {
    promise = Object.assign(Promise.resolve(fen), {
      status: 'fulfilled',
      value: fen,
    });
    positions.set(fen, promise);
  }
  return promise;
}

function childrenAt(tree: MoveNode[], line: string[]) {
  let nodes = tree;
  for (const san of line) {
    nodes = nodes.find((node) => node.san === san)?.children ?? [];
  }
  return nodes;
}

type Props = {
  name: string;
  side: 'white' | 'black';
  initialTree?: MoveNode[];
  initialLine?: string[];
};

export function MoveTreeEditor({
  name,
  side,
  initialTree = [],
  initialLine = [],
}: Props) {
  const [tree, setTree] = useState<MoveNode[]>(initialTree);
  const [line, setLine] = useState<string[]>(initialLine);

  const onMove = (move: string | PartialMove) => {
    const played = playMove(tree, line, move);
    if (!played) return;
    setTree(played.tree);
    setLine(played.line);
  };
  const back = () => setLine((current) => current.slice(0, -1));
  const toStart = () => setLine([]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') back();
      if (event.key === 'Home') toStart();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MoveTreeLayout
      fullHeightPanel
      board={
        <Board
          position={positionFor(line)}
          orientation={side}
          animatePieces
          showMoveHints
          onMove={onMove}
        />
      }
    >
      <h1 className="move-tree-heading">{name}</h1>
      <MoveTreePanel
        moves={
          tree.length === 0 ? undefined : (
            <MoveList
              line={line}
              next={childrenAt(tree, line).map((node) => node.san)}
              onBack={back}
              onToStart={toStart}
              onJump={(ply) => setLine(line.slice(0, ply))}
              onPlay={onMove}
            />
          )
        }
      />
    </MoveTreeLayout>
  );
}
