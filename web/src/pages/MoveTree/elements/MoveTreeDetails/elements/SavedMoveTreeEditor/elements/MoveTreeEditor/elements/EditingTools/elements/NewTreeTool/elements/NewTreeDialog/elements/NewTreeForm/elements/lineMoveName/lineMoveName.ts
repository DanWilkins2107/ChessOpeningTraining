import { firstPly } from '../../../../../../../../../../../../../../../../../../shared/firstPly/firstPly';
import { moveNumberText } from '../../../../../../../../../../../../../../../../../../shared/moveNumberText/moveNumberText';

export function lineMoveName(line: string[], startFen?: string | null): string {
  return `${moveNumberText(firstPly(startFen) + line.length - 1)} ${line.at(-1)}`;
}
