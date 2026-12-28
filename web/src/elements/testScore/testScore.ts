// fallow-ignore-file unused-file -- c9404aac 2027-01-29 landed ahead of daily test completion (c9404aac), its first consumer.
import type { Exercise } from '../../shared/Exercise/Exercise';

export type QuestionOutcome = 'rightFirstTry' | 'wrong' | 'unanswered';

export type TestLineResult = {
  type: Exercise['type'];
  outcomes: QuestionOutcome[];
};

type Question = { outcome: QuestionOutcome; weight: number };

const WEIGHT_GROWTH_PER_MOVE = 1.05;
const OTHER_COLOUR_WEIGHT_MULTIPLIER = 0.8;
const SPLIT_MOVE_WEIGHT = 2;

export function testScore(lines: TestLineResult[]): number {
  const answeredQuestions = lines
    .flatMap(weighQuestions)
    .filter(({ outcome }) => outcome !== 'unanswered');
  if (answeredQuestions.length === 0) return 100;

  const rightQuestions = answeredQuestions.filter(
    ({ outcome }) => outcome === 'rightFirstTry',
  );
  return floorPercent(
    (100 * totalWeight(rightQuestions)) / totalWeight(answeredQuestions),
  );
}

const weighQuestions = ({ type, outcomes }: TestLineResult): Question[] =>
  outcomes.map((outcome, moveIndex) => ({
    outcome,
    weight: questionWeight(type, moveIndex),
  }));

function questionWeight(type: Exercise['type'], moveIndex: number): number {
  if (type === 'split' || type === 'ownSplit') return SPLIT_MOVE_WEIGHT;
  const lineMoveWeight = WEIGHT_GROWTH_PER_MOVE ** moveIndex;
  return type === 'otherColour'
    ? OTHER_COLOUR_WEIGHT_MULTIPLIER * lineMoveWeight
    : lineMoveWeight;
}

const totalWeight = (questions: Question[]) =>
  questions.reduce((total, { weight }) => total + weight, 0);

// Adding decimal weights can leave a perfect test at 99.99999999999999.
const floorPercent = (percent: number) =>
  Math.floor(Number(percent.toFixed(6)));
