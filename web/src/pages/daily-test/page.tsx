import { BoardSettingsBoundary } from '../../shared/BoardSettingsBoundary/BoardSettingsBoundary';
import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { DailyTest } from './elements/DailyTest/DailyTest';
import { DailyTestLoadError } from './elements/DailyTestLoadError/DailyTestLoadError';
import { DailyTestLoading } from './elements/DailyTestLoading/DailyTestLoading';
import { NothingToTest } from './elements/NothingToTest/NothingToTest';
import { STUB_LINES } from './shared/stubLines/stubLines.constants';

export function DailyTestPage() {
  return (
    <BoardSettingsBoundary
      Loading={DailyTestLoading}
      LoadError={DailyTestLoadError}
    >
      <LoadBoundary Loading={DailyTestLoading} LoadError={DailyTestLoadError}>
        {STUB_LINES.length === 0 ? <NothingToTest /> : <DailyTest />}
      </LoadBoundary>
    </BoardSettingsBoundary>
  );
}
