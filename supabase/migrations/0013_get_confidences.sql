-- Confidence is never stored: it is folded from training_events on read.
-- Each event moves it 1 up (correct) or 1 down (wrong), kept between 0 and the move's max:
-- 5 for the user's own moves, 2 for the opponent's. The max matches web/src/elements/maxConfidence.
create function public.add_training_result(confidence integer, correct boolean, max_confidence integer)
returns integer
language sql
immutable
set search_path = ''
as $$
  select least(max_confidence, greatest(0, confidence + case when correct then 1 else -1 end));
$$;

create aggregate public.fold_confidence(correct boolean, max_confidence integer) (
  sfunc = public.add_training_result,
  stype = integer,
  initcond = '0'
);

-- Only the user's own moves reach 5; the position says whose turn it is (as isOwnMove in train-moves).
create function public.get_confidences()
returns table (side text, position text, san text, confidence integer)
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

grant execute on function public.add_training_result(integer, boolean, integer) to authenticated;
grant execute on function public.fold_confidence(boolean, integer) to authenticated;
grant execute on function public.get_confidences() to authenticated;
