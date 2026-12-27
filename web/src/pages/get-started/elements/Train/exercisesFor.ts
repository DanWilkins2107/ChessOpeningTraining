import type { ExercisePlay } from '../../../../shared/ExercisePlay/ExercisePlay';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { normaliseStartFen } from '../../../../shared/normaliseStartFen/normaliseStartFen';
import { Side } from '../../../../shared/Side/Side';
import type { ReadyMadeMoveTree } from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';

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

/** A line, the opponent's side of it, a second line, then where they split. */
export function exercisesFor(tree: ReadyMadeMoveTree): ExercisePlay[] {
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
  return [
    build('line', paths(first, true)),
    build('otherColour', paths(first, false)),
    // Picks up where it leaves the first line, so nothing is played twice.
    build('line', paths(second, true, shared)),
    build('split', [first.slice(0, shared + 1), second.slice(0, shared + 1)]),
  ];
}
