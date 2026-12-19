import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { useEffect, useRef, useState } from 'react';
import { Board } from '../../../../elements/Board/Board';
import type { MoveNode } from '../../../../elements/MoveNode/MoveNode';
import { playMove } from '../../../../elements/playMove/playMove';
import { MoveTreeLayout } from '../MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';
import { MoveList } from './MoveList';
import type { MoveListVariant } from './MoveList';
import './MoveTreeEditor.css';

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
  variant?: MoveListVariant;
};

export function MoveTreeEditor({
  name,
  side,
  initialTree = [],
  initialLine = [],
  variant = 'blocks',
}: Props) {
  const [tree, setTree] = useState<MoveNode[]>(initialTree);
  // The line last walked, and how far along it the board is. Forward retraces it.
  const [path, setPath] = useState<string[]>(initialLine);
  const [ply, setPly] = useState(initialLine.length);
  const line = path.slice(0, ply);

  const onMove = (move: string | PartialMove) => {
    const played = playMove(tree, line, move);
    if (!played) return;
    setTree(played.tree);
    const san = played.line[played.line.length - 1];
    setPath(path[ply] === san ? path : played.line);
    setPly(ply + 1);
  };

  const canBack = ply > 0;
  const nextSan = path[ply] ?? childrenAt(tree, line)[0]?.san;
  const canForward = nextSan !== undefined;

  const state = useRef({ path, ply, nextSan });
  state.current = { path, ply, nextSan };

  const back = () => setPly((p) => Math.max(0, p - 1));
  const toStart = () => setPly(0);
  const forward = () => {
    const { path, ply, nextSan } = state.current;
    if (nextSan === undefined) return;
    if (path[ply] !== nextSan) setPath([...path.slice(0, ply), nextSan]);
    setPly(ply + 1);
  };
  const toEnd = () => {
    const { path, ply } = state.current;
    let end = path;
    let nodes = childrenAt(tree, end);
    while (nodes.length > 0) {
      end = [...end, nodes[0].san];
      nodes = nodes[0].children;
    }
    if (end !== path) setPath(end);
    setPly(Math.max(ply, end.length));
  };
  const jump = (to: string[]) => {
    setPath(to);
    setPly(to.length);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') back();
      else if (event.key === 'ArrowRight') forward();
      else if (event.key === 'Home') toStart();
      else if (event.key === 'End') toEnd();
      else return;
      event.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const control = (
    label: string,
    key: string,
    icon: string,
    onClick: () => void,
    enabled: boolean,
  ) => (
    <button
      type="button"
      className="move-nav-button"
      onClick={onClick}
      disabled={!enabled}
      aria-label={label}
      title={`${label} (${key})`}
    >
      {icon}
    </button>
  );

  return (
    <MoveTreeLayout
      fullHeightPanel
      board={
        <div className="move-tree-editor-board">
          <h1 className="move-tree-editor-title">{name}</h1>
          <Board
            position={positionFor(line)}
            orientation={side}
            animatePieces
            showMoveHints
            onMove={onMove}
          />
          <div className="move-nav" role="group" aria-label="Move navigation">
            {control('To start', 'Home', '⏮', toStart, canBack)}
            {control('Back', '←', '◀', back, canBack)}
            {control('Forward', '→', '▶', forward, canForward)}
            {control('To end', 'End', '⏭', toEnd, canForward)}
          </div>
        </div>
      }
    >
      <MoveTreePanel
        moves={
          tree.length === 0 ? undefined : (
            <MoveList
              tree={tree}
              current={line}
              onJump={jump}
              variant={variant}
            />
          )
        }
      />
    </MoveTreeLayout>
  );
}
