import { BoardSettingsBoundary } from '../../shared/BoardSettingsBoundary/BoardSettingsBoundary';
import { DailyTest } from './elements/DailyTest/DailyTest';
import { DailyTestLoading } from './elements/DailyTestLoading/DailyTestLoading';

export function DailyTestPage() {
  return (
    <BoardSettingsBoundary Loading={DailyTestLoading}>
      <DailyTest />
    </BoardSettingsBoundary>
  );
}
