import { useEffect, useMemo, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { Chess, type PartialMove } from 'chess.ts';
import { Board } from '../../../elements/Board/Board';
import { Button } from '../../../shared/Button/Button';
import { HomeCard } from '../../../shared/HomeCard/HomeCard';
import { LineFeedback } from '../../../shared/LineFeedback/LineFeedback';
import type { LineFeedbackProps } from '../../../shared/LineFeedback/LineFeedback';
import type { MoveNode } from '../../../shared/MoveNode/MoveNode';
import { MovesSoFar } from '../../../shared/MovesSoFar/MovesSoFar';
import { MoveTreeName } from '../../../shared/MoveTreeName/MoveTreeName';
import { NameInput } from '../../../shared/NameInput/NameInput';
import { NamingRow } from '../../../shared/NamingRow/NamingRow';
import { PlayLayout } from '../../../shared/PlayLayout/PlayLayout';
import { PlayProgress } from '../../../shared/PlayProgress/PlayProgress';
import { PromptTitle } from '../../../shared/PromptTitle/PromptTitle';
import { RepertoireCard } from '../../../shared/RepertoireCard/RepertoireCard';
import { TreeList } from '../../../shared/TreeList/TreeList';
import { Side } from '../../../shared/Side/Side';
import { linePosition } from '../../../shared/linePosition/linePosition';
import { mapMovesToLineArray } from '../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import knight from '../../../shared/pieces/bN.svg';
import rook from '../../../shared/pieces/bR.svg';
import { MoveTreeEditor } from '../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/MoveTreeEditor';
import { SideSwitch } from '../elements/RepertoireList/shared/CreateItemForm/elements/CreateMoveTreeForm/elements/SideSwitch/SideSwitch';
import { RepertoireHeader } from '../shared/RepertoireHeader/RepertoireHeader';

export type Tree = { name: string; side: Side; moves: MoveNode[] };

export const isOwn = (ply: number, side: Side) =>
  (ply % 2 === 0) === (side === Side.White);

export const plies = (moves: MoveNode[]): number =>
  moves.reduce((sum, node) => sum + 1 + plies(node.children), 0);

export function sanOf(line: string[], move: PartialMove | string) {
  const chess = new Chess();
  for (const san of line) chess.move(san);
  return chess.move(move)?.san;
}

export function CreateForm({
  onCreate,
  onCancel = () => {},
}: {
  onCreate: (tree: Tree) => void;
  onCancel?: () => void;
}) {
  const [name, setName] = useState('');
  const [side, setSide] = useState<Side>(Side.White);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onCreate({ name: name.trim(), side, moves: [] });
  };
  return (
    <NamingRow onSubmit={submit}>
      <SideSwitch side={side} onChange={setSide} />
      <NameInput
        label="Move tree name"
        value={name}
        onChange={setName}
        onCancel={onCancel}
      />
      <Button disabled={name.trim() === ''}>Create</Button>
    </NamingRow>
  );
}

export function Editor({
  tree,
  onMoves,
}: {
  tree: Tree;
  onMoves: (moves: MoveNode[]) => void;
}) {
  const [initial] = useState(tree.moves);
  return (
    <MoveTreeEditor
      title={{ id: 'prototype', name: tree.name, refetch: async () => {} }}
      side={tree.side}
      moves={initial}
      onTree={onMoves}
    />
  );
}

export function Trees({ tree }: { tree: Tree }) {
  return (
    <section className="repertoire">
      <RepertoireHeader />
      <RepertoireCard>
        <TreeList>
          <li className="guide-tree-row">
            <MoveTreeName name={tree.name} side={tree.side} />
          </li>
        </TreeList>
      </RepertoireCard>
    </section>
  );
}

export function HomeWithTree({ tree, top }: { tree: Tree; top?: ReactNode }) {
  return (
    <div className="repertoire-page">
      {top}
      <div className="repertoire-cards">
        <HomeCard
          tone="accent"
          piece={knight}
          heading="Train"
          stats={['Trained today']}
          action={{ to: '/train', label: 'Start training' }}
        />
        <HomeCard
          tone="ink"
          piece={rook}
          heading="Daily test"
          stats={['Not started']}
          action={{ to: '/daily-test', label: 'Start test' }}
        />
      </div>
      <Trees tree={tree} />
    </div>
  );
}

// Plays the first line back: the user's moves are asked, replies play
// themselves.
export function Train({ tree, done }: { tree: Tree; done: ReactNode }) {
  const [line] = useState(() => mapMovesToLineArray(tree.moves)[0] ?? []);
  const [ply, setPly] = useState(0);
  const [feedback, setFeedback] = useState<LineFeedbackProps>({
    tone: 'idle',
    text: 'Play the move from your repertoire.',
  });
  const played = useMemo(() => line.slice(0, ply), [line, ply]);
  const position = useMemo(() => linePosition(played), [played]);
  const finished = ply >= line.length;
  const asking = !finished && isOwn(ply, tree.side);
  const own = line.filter((_, i) => isOwn(i, tree.side)).length;
  const ownDone = played.filter((_, i) => isOwn(i, tree.side)).length;
  const unfinishedHeading = asking ? 'Your move' : 'Their reply';

  useEffect(() => {
    if (finished || asking) return;
    const timer = setTimeout(() => setPly((p) => p + 1), 700);
    return () => clearTimeout(timer);
  }, [finished, asking, ply]);

  const play = (move: PartialMove) => {
    if (!asking) return;
    if (sanOf(played, move) === line[ply]) {
      setPly(ply + 1);
      setFeedback({ tone: 'right', text: `${line[ply]} is right.` });
    } else {
      setFeedback({
        tone: 'wrong',
        text: `Not that one. Your move here is ${line[ply]}.`,
      });
    }
  };

  return (
    <PlayLayout
      progress={
        <PlayProgress
          tone="accent"
          heading="Training"
          count={`${ownDone} of ${own} moves`}
          bar={{ label: 'Moves trained', done: ownDone, total: own }}
        />
      }
      board={
        <Board
          position={position}
          orientation={tree.side}
          animatePieces
          showMoveHints
          onMove={play}
        />
      }
      prompt={
        <>
          <PromptTitle
            side={tree.side}
            heading={finished ? 'Line complete' : unfinishedHeading}
            detail={tree.name}
          />
          <MovesSoFar moves={played} asking={asking} />
          {finished ? done : <LineFeedback {...feedback} />}
        </>
      }
    />
  );
}
