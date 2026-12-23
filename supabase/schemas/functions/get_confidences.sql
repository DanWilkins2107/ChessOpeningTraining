create function public.get_confidences()
returns table (side text, "position" text, san text, confidence integer)
language sql
stable
security invoker
set search_path = ''
as $$
  select
    events.side,
    events.position,
    events.san,
    public.fold_confidence(
      events.correct,
      case when split_part(events.position, ' ', 2) = left(events.side, 1) then 5 else 2 end
      order by events.id
    )
  from public.training_events events
  where events.owner_id = (select auth.uid())
  group by events.side, events.position, events.san;
$$;
revoke all on function public.get_confidences() from public, anon, authenticated;

grant execute on function public.get_confidences() to authenticated;
