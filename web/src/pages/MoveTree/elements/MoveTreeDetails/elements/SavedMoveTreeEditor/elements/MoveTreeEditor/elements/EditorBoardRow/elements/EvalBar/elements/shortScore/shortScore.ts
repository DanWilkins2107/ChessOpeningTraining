import type { EngineScore } from '../../../../../../shared/EngineScore/EngineScore';
import { formatScore } from '../../../../../../shared/formatScore/formatScore';

export function shortScore(score: EngineScore): string {
  const unsigned = formatScore(score).replace(/^[+-]/, '');
  // Four characters is all the bar has room for.
  return unsigned.slice(0, 4).replace(/\.$/, '');
}
