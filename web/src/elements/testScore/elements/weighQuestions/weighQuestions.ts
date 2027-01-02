// fallow-ignore-file unused-file -- c9404aac 2027-01-29 landed ahead of daily test completion (c9404aac), its first consumer.
import type { Question } from '../../shared/Question/Question';
import { questionWeight } from './elements/questionWeight/questionWeight';
import type { TestLineResult } from '../../../../shared/TestLineResult/TestLineResult';

export const weighQuestions = ({
  type,
  outcomes,
}: TestLineResult): Question[] =>
  outcomes.map((outcome, moveIndex) => ({
    outcome,
    weight: questionWeight(type, moveIndex),
  }));
