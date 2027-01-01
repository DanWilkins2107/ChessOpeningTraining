-- moves holds a MoveNode[] that movesSchema (web/src/shared/movesSchema/movesSchema.ts) loads. A change to the
-- shape validate_move_tree_moves checks must change that schema too.
create table public.move_trees (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  folder_id uuid,
  name text not null check (name = trim(name) and char_length(name) between 1 and 100),
  side text not null check (side in ('white', 'black')),
  moves jsonb not null default '[]',
  -- The full FEN that moves are played from. Null is the normal start position. Only the format is checked here,
  -- not that the position is legal.
  start_fen text check (
    start_fen ~ '^[1-8pnbrqkPNBRQK]{1,8}(/[1-8pnbrqkPNBRQK]{1,8}){7} [wb] (-|KQ?k?q?|Qk?q?|kq?|q) (-|[a-h][36]) (0|[1-9][0-9]{0,3}) [1-9][0-9]{0,3}$'
  ),
  created_at timestamptz not null default now(),
  -- Set by append_move_tree_position on insert, then by move_move_tree. The default only lets inserts, and the
  -- generated types, leave it out.
  position int not null default 0 check (position >= 0),
  -- Set by bump_moves_version when moves or start_fen change, so save_moves and change_start_fen can refuse a save
  -- based on out-of-date ones.
  moves_version int not null default 0 check (moves_version >= 0),
  -- Which side's moves in this tree the owner is trained on.
  train_your_moves boolean not null default true,
  train_opponents_moves boolean not null default true,
  -- Deferred, so a reorder can pass through duplicates within one transaction. Also the (owner_id, folder_id) index.
  unique nulls not distinct (owner_id, folder_id, position) deferrable initially deferred,
  -- Keeps a move tree out of another user's folder. A null folder_id puts it at the top level.
  foreign key (folder_id, owner_id) references public.folders (id, owner_id) on delete cascade
);

revoke all on table public.move_trees from anon, authenticated;
-- Accessed by functions:
--   append_move_tree_position (invoker)
--   bump_moves_version (invoker)
--   change_start_fen (definer)
--   enforce_move_trees_per_owner_limit (invoker)
--   get_move_trees (invoker)
--   get_repertoire (invoker)
--   move_move_tree (definer)
--   save_moves (invoker)
--   validate_move_tree_moves (invoker)

grant select on table public.move_trees to authenticated;
create policy "Owners read their move trees" on public.move_trees
  for select to authenticated
  using (owner_id = (select auth.uid()));

grant insert (folder_id, name, side, moves, start_fen) on table public.move_trees to authenticated;
create policy "Owners create their move trees" on public.move_trees
  for insert to authenticated
  with check (owner_id = (select auth.uid()));

-- Moves go through move_move_tree, which renumbers both the old and new siblings. start_fen goes
-- through change_start_fen, which saves the moves that still fit it too.
grant update (name, side, moves, train_your_moves, train_opponents_moves) on table public.move_trees to authenticated;
create policy "Owners update their move trees" on public.move_trees
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

grant delete on table public.move_trees to authenticated;
create policy "Owners delete their move trees" on public.move_trees
  for delete to authenticated
  using (owner_id = (select auth.uid()));
