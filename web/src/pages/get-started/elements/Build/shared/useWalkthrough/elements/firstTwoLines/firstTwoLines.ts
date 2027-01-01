import { splitPly } from '../../shared/splitPly/splitPly';

/** The first line, then the one that splits off it earliest. */
export function firstTwoLines([first, ...others]: string[][]) {
  const [second] = others.sort(
    (a, b) => splitPly(a, first) - splitPly(b, first),
  );
  return second ? [first, second] : [first];
}
