import type { ExercisePlay } from '../../../../shared/ExercisePlay/ExercisePlay';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { normaliseStartFen } from '../../../../shared/normaliseStartFen/normaliseStartFen';
import { Side } from '../../../../shared/Side/Side';
import { ENDGAMES } from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import type {
  RatingLevel,
  ReadyMadeMoveTree,
} from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

export type ExerciseKind = 'line' | 'again' | 'theirs' | 'second' | 'split';

function kindsFor(level: RatingLevel, endgame: boolean): ExerciseKind[] {
  if (level === 'new_to_chess' || level === 'under_800')
    return ['line', 'again'];
  // In an endgame, their moves would mean practising the losing side.
  const both: ExerciseKind[] = ['line', endgame ? 'second' : 'theirs'];
  return level === 'over_1500' ? [...both, 'split'] : both;
}

const mainLine = ([first]: MoveNode[]): string[] =>
  first ? [first.san, ...mainLine(first.children)] : [];

/** Two lines through the tree, and how many moves they share. */
function linesIn(moves: MoveNode[]) {
  const shared: string[] = [];
  let level = moves;
  while (level.length === 1) {
    shared.push(level[0].san);
    level = level[0].children;
  }
  const [first, second] = level.map(({ san, children }) => [
    ...shared,
    san,
    ...mainLine(children),
  ]);
  return { first, second, shared: shared.length };
}

export function exercisesFor(
  tree: ReadyMadeMoveTree,
  level: RatingLevel,
): { kind: ExerciseKind; play: ExercisePlay }[] {
  const { first, second, shared } = linesIn(tree.moves);
  const paths = (line: string[], own: boolean, from = 0) =>
    line
      .map((_, i) => line.slice(0, i + 1))
      .filter(
        (_, i) =>
          i >= from && ((i % 2 === 0) === (tree.side === Side.White)) === own,
      );
  const build = (
    type: ExercisePlay['type'],
    toPlay: string[][],
  ): ExercisePlay => ({
    type,
    side: tree.side,
    startFen: normaliseStartFen(tree.startFen),
    toPlay,
    done: [],
    missed: false,
  });
  const plays: Record<ExerciseKind, () => ExercisePlay> = {
    line: () => build('line', paths(first, true)),
    again: () => build('line', paths(first, true)),
    theirs: () => build('otherColour', paths(first, false)),
    // Picks up where it leaves the first line, so nothing is played twice.
    second: () => build('line', paths(second, true, shared)),
    split: () =>
      build('split', [first.slice(0, shared + 1), second.slice(0, shared + 1)]),
  };
  return kindsFor(level, ENDGAMES.includes(tree)).map((kind) => ({
    kind,
    play: plays[kind](),
  }));
}
