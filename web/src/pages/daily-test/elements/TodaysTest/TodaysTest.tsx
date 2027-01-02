import { useState } from 'react';
import { localDay } from '../../../../shared/localDay/localDay';
import { DailyTestLoading } from '../../shared/DailyTestLoading/DailyTestLoading';
import { DailyTest } from './elements/DailyTest/DailyTest';
import { NothingToTest } from './elements/NothingToTest/NothingToTest';
import { TestResults } from './elements/TestResults/TestResults';
import type { SavedProgress } from './shared/SavedProgress/SavedProgress';
import { useSaveProgress } from './elements/useSaveProgress/useSaveProgress';
import { useTodaysTest } from './elements/useTodaysTest/useTodaysTest';

export function TodaysTest() {
  // Kept from opening, so playing past midnight stays on the same test.
  const [day] = useState(() => localDay(new Date()));
  const test = useTodaysTest(day);
  const { save, saveFailure } = useSaveProgress(day);
  const [progress, setProgress] = useState<SavedProgress>();
  const [viewingResults, setViewingResults] = useState(false);

  if (test === undefined) return <DailyTestLoading />;
  if (test === null) return <NothingToTest />;
  if (viewingResults || test.line_index === test.lines.length)
    return (
      <TestResults lines={test.lines} results={(progress ?? test).results} />
    );
  return (
    <DailyTest
      test={test}
      onProgress={(latest) => {
        setProgress(latest);
        save(latest);
      }}
      onViewResults={() => setViewingResults(true)}
      saveFailure={saveFailure}
    />
  );
}
