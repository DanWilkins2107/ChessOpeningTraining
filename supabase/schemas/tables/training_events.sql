-- One row per move trained. Written only by the train-moves edge function (service role); owners read.
-- position and san match trainingEventSchema (supabase/functions/train-moves/trainingEvent.ts).
-- position is the FEN the move is played from, without the move counters (web/src/elements/attachConfidences/elements/keyMoveTree/elements/positionKey).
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

revoke all on table public.training_events from anon, authenticated;
-- Accessed by functions:
--   get_confidences (invoker)

grant select on table public.training_events to authenticated;
create policy "Owners read their training events" on public.training_events
  for select to authenticated
  using (owner_id = (select auth.uid()));
