import type { TestLine } from '../../../../../../../../../../../../../../supabase/functions/start-daily-test/TestLine';

export function pathsToAsk(line: TestLine): string[][] {
  switch (line.type) {
    case 'line':
    case 'otherColour':
      return line.askedMoveIndexes.map((index) =>
        line.path.slice(0, index + 1),
      );
    case 'split':
    case 'ownSplit':
      return line.replies.map((reply) => [...line.path, reply]);
  }
}
