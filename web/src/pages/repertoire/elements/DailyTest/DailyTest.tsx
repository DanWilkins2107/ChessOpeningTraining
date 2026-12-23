import { DailyTestCard } from '../DailyTestCard/DailyTestCard';
import { useDailyTest } from '../useDailyTest/useDailyTest';

export function DailyTest() {
  return <DailyTestCard test={useDailyTest()} />;
}
