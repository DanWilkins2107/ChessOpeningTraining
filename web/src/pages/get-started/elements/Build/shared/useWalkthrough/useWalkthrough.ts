import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { mapMovesToLineArray } from '../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import { whoseMove } from '../../../../../../shared/whoseMove/whoseMove';
import type { ReadyMadeMoveTree } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

const REPLY_MS = 900;
// Longer, so they can read why the tree splits.
const SPLIT_MS = 2200;

type Stage = 'yours' | 'theirs' | 'lineAdded' | 'ready';

const splitPly = (line: string[], previous: string[]) =>
  line.findIndex((san, ply) => san !== previous[ply]);

/** Steps through a tree a line at a time, each from where it splits off. */
export function useWalkthrough(
  tree: ReadyMadeMoveTree,
  firstLineOnly: boolean,
) {
  const lines = useMemo(() => {
    const all = mapMovesToLineArray(tree.moves);
    return firstLineOnly ? all.slice(0, 1) : all;
  }, [tree, firstLineOnly]);
  const [lineIndex, setLineIndex] = useState(0);
  const [ply, setPly] = useState(0);
  const [wrong, setWrong] = useState(false);

  const line = lines[lineIndex];
  const moves = useMemo(() => line.slice(0, ply), [line, ply]);
  const position = useMemo(
    () => linePosition(moves, tree.startFen),
    [moves, tree],
  );
  const next = line[ply];

  const stageNow = (): Stage => {
    if (ply === line.length)
      return lineIndex === lines.length - 1 ? 'ready' : 'lineAdded';
    return whoseMove(tree.side, position.value, 0) === 'own'
      ? 'yours'
      : 'theirs';
  };
  const stage = stageNow();
  const splitting =
    lineIndex > 0 && ply === splitPly(line, lines[lineIndex - 1]);

  useEffect(() => {
    if (stage !== 'theirs') return;
    const timer = setTimeout(
      () => setPly(ply + 1),
      splitting ? SPLIT_MS : REPLY_MS,
    );
    return () => clearTimeout(timer);
  }, [stage, splitting, ply]);

  const playNext = () => {
    if (stage !== 'yours') return;
    setWrong(false);
    setPly(ply + 1);
  };

  return {
    stage,
    splitting,
    wrong,
    next,
    moves,
    position,
    linesSoFar: [...lines.slice(0, lineIndex), moves],
    lineCount: lines.length,
    playNext,
    onMove: (move: PartialMove) => {
      if (stage !== 'yours') return;
      if (new Chess(position.value).move(move)?.san === next) playNext();
      else setWrong(true);
    },
    addLine: () => {
      setLineIndex(lineIndex + 1);
      setPly(splitPly(lines[lineIndex + 1], line));
    },
  };
}
