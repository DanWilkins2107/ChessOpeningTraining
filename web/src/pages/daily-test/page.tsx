import { BoardSettingsBoundary } from '../../shared/BoardSettingsBoundary/BoardSettingsBoundary';
import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { DailyTest } from './elements/DailyTest/DailyTest';
import { DailyTestLoadError } from './elements/DailyTestLoadError/DailyTestLoadError';
import { DailyTestLoading } from './elements/DailyTestLoading/DailyTestLoading';

export function DailyTestPage() {
  return (
    <BoardSettingsBoundary Loading={DailyTestLoading}>
      <LoadBoundary Loading={DailyTestLoading} LoadError={DailyTestLoadError}>
        <DailyTest />
      </LoadBoundary>
    </BoardSettingsBoundary>
  );
}
