// fallow-ignore-file unused-file -- c9404aac 2027-01-29 landed ahead of daily test completion (c9404aac), its first consumer.
import type { Question } from '../../shared/Question/Question';

export const totalWeight = (questions: Question[]) =>
  questions.reduce((total, { weight }) => total + weight, 0);
