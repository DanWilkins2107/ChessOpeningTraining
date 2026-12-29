drop policy "Owners start a daily test within a day of today" on public.daily_tests;

revoke insert (day, lines) on table public.daily_tests from authenticated;
