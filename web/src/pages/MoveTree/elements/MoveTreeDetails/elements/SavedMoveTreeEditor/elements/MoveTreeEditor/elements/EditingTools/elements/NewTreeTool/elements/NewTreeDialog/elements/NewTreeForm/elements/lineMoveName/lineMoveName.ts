import { moveNumberText } from '../../../../../../../../../../../../../../../../../../shared/moveNumberText/moveNumberText';

export function lineMoveName(line: string[]): string {
  return `${moveNumberText(line.length - 1)} ${line.at(-1)}`;
}
