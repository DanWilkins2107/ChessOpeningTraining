// fallow-ignore-file unused-file -- c9404aac 2027-01-29 landed ahead of daily test completion (c9404aac), its first consumer.
import { floorPercent } from './elements/floorPercent/floorPercent';
import type { TestLineResult } from '../../shared/TestLineResult/TestLineResult';
import { totalWeight } from './elements/totalWeight/totalWeight';
import { weighQuestions } from './elements/weighQuestions/weighQuestions';

export function testScore(lines: TestLineResult[]): number {
  const questions = lines.flatMap(weighQuestions);
  if (questions.length === 0) return 100;

  const rightQuestions = questions.filter(
    ({ outcome }) => outcome === 'rightFirstTry',
  );
  return floorPercent(
    (100 * totalWeight(rightQuestions)) / totalWeight(questions),
  );
}
