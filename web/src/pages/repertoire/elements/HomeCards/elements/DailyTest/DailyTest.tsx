import { DailyTestCard } from '../../../../../../shared/DailyTestCard/DailyTestCard';
import { useDailyTest } from './elements/useDailyTest/useDailyTest';

export function DailyTest() {
  return <DailyTestCard test={useDailyTest()} />;
}
