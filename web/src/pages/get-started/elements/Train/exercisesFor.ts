import type { ExercisePlay } from '../../../../shared/ExercisePlay/ExercisePlay';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { normaliseStartFen } from '../../../../shared/normaliseStartFen/normaliseStartFen';
import { Side } from '../../../../shared/Side/Side';
import { ENDGAMES } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import type {
  RatingLevel,
  ReadyMadeMoveTree,
} from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

export type ExerciseKind =
  | 'line'
  | 'again'
  | 'theirs'
  | 'second'
  | 'secondFromStart'
  | 'split'
  | 'splitAgain';

export type PlannedExercise = { kind: ExerciseKind; play: ExercisePlay };

function kindsFor(level: RatingLevel, endgame: boolean): ExerciseKind[] {
  switch (level) {
    case 'new_to_chess':
    case 'under_800':
      return ['line', 'again', 'second', 'secondFromStart'];
    case '800_to_1500':
      // In an endgame, their moves would mean practising the losing side.
      return endgame
        ? ['line', 'again', 'second', 'secondFromStart', 'split']
        : ['line', 'again', 'theirs', 'second', 'split'];
    case 'over_1500':
      return [
        'line',
        'again',
        'second',
        'split',
        'secondFromStart',
        'splitAgain',
      ];
  }
}

const mainLine = ([first]: MoveNode[]): string[] =>
  first ? [first.san, ...mainLine(first.children)] : [];

/** The first two lines, and every move at the point where they split. */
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
  const replies = level.map(({ san }) => [...shared, san]);
  return { first, second, replies, shared: shared.length };
}

export function exercisesFor(
  tree: ReadyMadeMoveTree,
  level: RatingLevel,
): PlannedExercise[] {
  const { first, second, replies, shared } = linesIn(tree.moves);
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
    secondFromStart: () => build('line', paths(second, true)),
    split: () => build('split', replies),
    splitAgain: () => build('split', replies),
  };
  return kindsFor(level, ENDGAMES.includes(tree)).map((kind) => ({
    kind,
    play: plays[kind](),
  }));
}
