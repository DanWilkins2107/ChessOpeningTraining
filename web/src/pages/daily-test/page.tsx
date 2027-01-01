import { BoardSettingsBoundary } from '../../shared/BoardSettingsBoundary/BoardSettingsBoundary';
import { DailyTestLoadError } from './elements/DailyTestLoadError/DailyTestLoadError';
import { TodaysTest } from './elements/TodaysTest/TodaysTest';
import { DailyTestLoading } from './shared/DailyTestLoading/DailyTestLoading';

export function DailyTestPage() {
  return (
    <BoardSettingsBoundary
      Loading={DailyTestLoading}
      LoadError={DailyTestLoadError}
    >
      <TodaysTest />
    </BoardSettingsBoundary>
  );
}
