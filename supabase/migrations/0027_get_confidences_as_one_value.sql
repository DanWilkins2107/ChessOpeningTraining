-- Dropped first: a function’s return type can’t be replaced.
drop function public.get_confidences();

-- One value, not a row per move: the API cuts off rows past its limit (1,000 by default).
create function public.get_confidences()
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$
  select coalesce(jsonb_agg(to_jsonb(confidences)), '[]')
  from (
    select
      events.side,
      events.position,
      events.san,
      public.fold_confidence(
        events.correct,
        case when split_part(events.position, ' ', 2) = left(events.side, 1) then 5 else 2 end
        order by events.id
      ) as confidence
    from public.training_events events
    where events.owner_id = (select auth.uid())
    group by events.side, events.position, events.san
  ) confidences;
$$;
revoke all on function public.get_confidences() from public, anon, authenticated;

grant execute on function public.get_confidences() to authenticated;
