import { useState } from 'react';
import { localDay } from '../../../../shared/localDay/localDay';
import { DailyTestLoading } from '../../shared/DailyTestLoading/DailyTestLoading';
import { DailyTest } from './elements/DailyTest/DailyTest';
import { NothingToTest } from './elements/NothingToTest/NothingToTest';
import { useSaveProgress } from './elements/useSaveProgress/useSaveProgress';
import { useTodaysTest } from './elements/useTodaysTest/useTodaysTest';

export function TodaysTest() {
  const [dayOpened] = useState(() => localDay(new Date()));
  const test = useTodaysTest(dayOpened);
  const { save, saveFailure } = useSaveProgress(dayOpened);

  if (test === undefined) return <DailyTestLoading />;
  if (test === null) return <NothingToTest />;
  return <DailyTest test={test} onProgress={save} saveFailure={saveFailure} />;
}
