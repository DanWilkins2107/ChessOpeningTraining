import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.ts';
import type { PartialMove } from 'chess.ts';
import { linePosition } from '../../../../../../shared/linePosition/linePosition';
import { mapMovesToLineArray } from '../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import { whoseMove } from '../../../../../../shared/whoseMove/whoseMove';
import type { ReadyMadeMoveTree } from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { firstLineAndEarliestSplit } from './elements/firstLineAndEarliestSplit/firstLineAndEarliestSplit';
import { splitPly } from './shared/splitPly/splitPly';
import { REPLY_MS, SPLIT_MS } from './useWalkthrough.constants';

type Stage = 'yours' | 'theirs' | 'lineAdded' | 'ready';

/** Steps through a tree a line at a time, each from where it splits off. */
export function useWalkthrough(tree: ReadyMadeMoveTree, twoLinesOnly: boolean) {
  const lines = useMemo(() => {
    const all = mapMovesToLineArray(tree.moves);
    return twoLinesOnly ? firstLineAndEarliestSplit(all) : all;
  }, [tree, twoLinesOnly]);
  const [lineIndex, setLineIndex] = useState(0);
  const [ply, setPly] = useState(0);
  const [playedWrongMove, setPlayedWrongMove] = useState(false);

  const line = lines[lineIndex];
  const moves = useMemo(() => line.slice(0, ply), [line, ply]);
  const position = useMemo(
    () => linePosition(moves, tree.startFen),
    [moves, tree],
  );
  const nextMove = line[ply];

  const stageNow = (): Stage => {
    if (ply === line.length)
      return lineIndex === lines.length - 1 ? 'ready' : 'lineAdded';
    return whoseMove(tree.side, position.value, 0) === 'own'
      ? 'yours'
      : 'theirs';
  };
  const stage = stageNow();
  const atSplit = lineIndex > 0 && ply === splitPly(line, lines[lineIndex - 1]);

  useEffect(() => {
    if (stage !== 'theirs') return;
    const timer = setTimeout(
      () => setPly(ply + 1),
      atSplit ? SPLIT_MS : REPLY_MS,
    );
    return () => clearTimeout(timer);
  }, [stage, atSplit, ply]);

  const playNext = () => {
    if (stage !== 'yours') return;
    setPlayedWrongMove(false);
    setPly(ply + 1);
  };

  return {
    stage,
    atSplit,
    playedWrongMove,
    nextMove,
    moves,
    position,
    linesSoFar: [...lines.slice(0, lineIndex), moves],
    lineCount: lines.length,
    playNext,
    onMove: (move: PartialMove) => {
      if (stage !== 'yours') return;
      if (new Chess(position.value).move(move)?.san === nextMove) playNext();
      else setPlayedWrongMove(true);
    },
    startNextLine: () => {
      setLineIndex(lineIndex + 1);
      setPly(splitPly(lines[lineIndex + 1], line));
    },
  };
}
