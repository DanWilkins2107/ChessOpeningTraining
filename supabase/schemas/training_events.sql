-- One row per move trained. Written only by the train-moves edge function (service role); owners read.
-- position and san match trainingEventSchema (supabase/functions/train-moves/trainingEvent.ts).
-- position is the FEN the move is played from, without the move counters (web/src/elements/positionKey).
create table public.training_events (
  id bigint generated always as identity primary key,
  owner_id uuid not null references auth.users on delete cascade,
  side text not null check (side in ('white', 'black')),
  position text not null check (
    position ~ '^[1-8pnbrqkPNBRQK]{1,8}(/[1-8pnbrqkPNBRQK]{1,8}){7} [wb] (-|KQ?k?q?|Qk?q?|kq?|q) (-|[a-h][36])$'
  ),
  san text not null check (
    san ~ '^(O-O(-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?)[+#]?$'
  ),
  correct boolean not null,
  day date not null,
  created_at timestamptz not null default now()
);

create index training_events_owner_id_side_id_idx on public.training_events (owner_id, side, id);

alter table public.training_events enable row level security;
revoke all on table public.training_events from anon, authenticated;

grant select on table public.training_events to authenticated;
create policy "Owners read their training events" on public.training_events
  for select to authenticated
  using (owner_id = (select auth.uid()));

create function public.add_training_result(confidence integer, correct boolean, max_confidence integer)
returns integer
language sql
immutable
set search_path = ''
as $$
  select least(max_confidence, greatest(0, confidence + case when correct then 1 else -1 end));
$$;
revoke all on function public.add_training_result(integer, boolean, integer) from public, anon, authenticated;

grant execute on function public.add_training_result(integer, boolean, integer) to authenticated;

create aggregate public.fold_confidence(correct boolean, max_confidence integer) (
  sfunc = public.add_training_result,
  stype = integer,
  initcond = '0'
);
revoke all on function public.fold_confidence(boolean, integer) from public, anon, authenticated;

grant execute on function public.fold_confidence(boolean, integer) to authenticated;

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
