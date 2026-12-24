create table public.folders (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  parent_id uuid check (parent_id <> id),
  name text not null check (name = trim(name) and char_length(name) between 1 and 100),
  created_at timestamptz not null default now(),
  -- Set by append_folder_position on insert, then by move_folder. The default only lets inserts, and the generated
  -- types, leave it out.
  position int not null default 0 check (position >= 0),
  -- Target of move_trees' (folder_id, owner_id) and folders' (parent_id, owner_id) foreign keys.
  unique (id, owner_id),
  -- Deferred, so a reorder can pass through duplicates within one transaction. Also the (owner_id, parent_id) index.
  unique nulls not distinct (owner_id, parent_id, position) deferrable initially deferred,
  -- Keeps a folder out of another user's folder. A null parent_id puts it at the root.
  foreign key (parent_id, owner_id) references public.folders (id, owner_id) on delete cascade
);

revoke all on table public.folders from anon, authenticated;
-- Accessed by functions:
--   append_folder_position (invoker)
--   enforce_folders_per_owner_limit (invoker)
--   get_repertoire (invoker)
--   move_folder (definer)
--   move_move_tree (definer)
--   validate_folder_nesting (invoker)

grant select on table public.folders to authenticated;
create policy "Owners read their folders" on public.folders
  for select to authenticated
  using (owner_id = (select auth.uid()));

grant insert (parent_id, name) on table public.folders to authenticated;
create policy "Owners create their folders" on public.folders
  for insert to authenticated
  with check (owner_id = (select auth.uid()));

-- Moves go through move_folder, which renumbers both the old and new siblings.
grant update (name) on table public.folders to authenticated;
create policy "Owners update their folders" on public.folders
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

grant delete on table public.folders to authenticated;
create policy "Owners delete their folders" on public.folders
  for delete to authenticated
  using (owner_id = (select auth.uid()));
