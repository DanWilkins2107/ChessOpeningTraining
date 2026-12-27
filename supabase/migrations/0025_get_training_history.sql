-- The caller's training over the 7 days up to today, which is their own day. Lists run oldest first.
create function public.get_training_history(today date)
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$
  select jsonb_build_object(
    'moves_trained_by_day', (
      select jsonb_agg(coalesce(days.moves_trained, 0) order by days_ago desc)
      from generate_series(0, 6) days_ago
      left join public.training_days days
        on days.owner_id = (select auth.uid()) and days.day = today - days_ago
    ),
    -- null: no test finished that day.
    'daily_test_scores', (
      select jsonb_agg(tests.score order by days_ago desc)
      from generate_series(0, 6) days_ago
      left join public.daily_tests tests
        on tests.owner_id = (select auth.uid()) and tests.day = today - days_ago
    ),
    -- Only the user's own moves, the ones moves_trained counts. null: none trained.
    'accuracy', (
      select round(100.0 * count(*) filter (where events.correct) / nullif(count(*), 0))
      from public.training_events events
      where events.owner_id = (select auth.uid())
        and events.day between today - 6 and today
        and split_part(events.position, ' ', 2) = left(events.side, 1)
    ),
    -- Days in a row with a move trained, however far back. Yesterday's streak stands until today ends.
    'streak_days', (
      select count(*)
      from (
        select
          days.day,
          max(days.day) over () as last_day,
          row_number() over (order by days.day desc)::integer as nth_most_recent
        from public.training_days days
        where days.owner_id = (select auth.uid()) and days.day <= today and days.moves_trained > 0
      ) trained_days
      where trained_days.last_day >= today - 1 and trained_days.day = trained_days.last_day - (trained_days.nth_most_recent - 1)
    )
  );
$$;
revoke all on function public.get_training_history(date) from public, anon, authenticated;

grant execute on function public.get_training_history(date) to authenticated;
