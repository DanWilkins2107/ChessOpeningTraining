// fallow-ignore-file unused-file -- c9404aac 2027-01-29 landed ahead of daily test completion (c9404aac), its first consumer.
import type { Exercise } from '../../shared/Exercise/Exercise';

export type QuestionOutcome = 'rightFirstTry' | 'wrong' | 'unanswered';

export type TestLineResult = {
  type: Exercise['type'];
  outcomes: QuestionOutcome[];
};

type Question = { outcome: QuestionOutcome; weight: number };

const WEIGHT_GROWTH_PER_MOVE = 1.05;
const OTHER_COLOUR_WEIGHT = 0.8;
const SPLIT_REPLY_WEIGHT = 2;

export function testScore(lines: TestLineResult[]): number {
  const answered = lines
    .flatMap(weighQuestions)
    .filter(({ outcome }) => outcome !== 'unanswered');
  if (answered.length === 0) return 100;

  const right = answered.filter(({ outcome }) => outcome === 'rightFirstTry');
  return floorPercent((100 * totalWeight(right)) / totalWeight(answered));
}

const weighQuestions = ({ type, outcomes }: TestLineResult): Question[] =>
  outcomes.map((outcome, index) => ({
    outcome,
    weight: questionWeight(type, index),
  }));

function questionWeight(type: Exercise['type'], index: number): number {
  if (type === 'split' || type === 'ownSplit') return SPLIT_REPLY_WEIGHT;
  const lineWeight = WEIGHT_GROWTH_PER_MOVE ** index;
  return type === 'otherColour' ? OTHER_COLOUR_WEIGHT * lineWeight : lineWeight;
}

const totalWeight = (questions: Question[]) =>
  questions.reduce((total, { weight }) => total + weight, 0);

// Adding decimal weights can leave a perfect test at 99.99999999999999.
const floorPercent = (percent: number) =>
  Math.floor(Number(percent.toFixed(6)));
