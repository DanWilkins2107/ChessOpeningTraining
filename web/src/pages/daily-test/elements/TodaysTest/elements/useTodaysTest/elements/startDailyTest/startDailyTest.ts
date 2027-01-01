import { supabase } from '../../../../../../../../supabase';
import type { StartedTest } from '../../../../shared/StartedTest/StartedTest';

export async function startDailyTest(day: string) {
  const { data, error } = await supabase.functions.invoke<{
    test: StartedTest | null;
  }>('start-daily-test', { body: { day } });
  if (data === null) throw error;
  return data.test;
}
