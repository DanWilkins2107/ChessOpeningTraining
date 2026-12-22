-- moves holds a MoveNode[] that movesSchema (web/src/elements/movesSchema/movesSchema.ts) loads. A change to the
-- shape validate_move_tree_moves checks must change that schema too.
create table public.move_trees (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  folder_id uuid,
  name text not null check (name = trim(name) and char_length(name) between 1 and 100),
  side text not null check (side in ('white', 'black')),
  moves jsonb not null default '[]',
  created_at timestamptz not null default now(),
  -- Set by append_move_tree_position on insert, then by move_move_tree.
  position int not null check (position >= 0),
  -- Deferred, so a reorder can pass through duplicates within one transaction. Also the (owner_id, folder_id) index.
  unique nulls not distinct (owner_id, folder_id, position) deferrable initially deferred,
  -- Keeps a move tree out of another user's folder. A null folder_id puts it at the top level.
  foreign key (folder_id, owner_id) references public.folders (id, owner_id) on delete cascade
);

alter table public.move_trees enable row level security;
revoke all on table public.move_trees from anon, authenticated;

grant select on table public.move_trees to authenticated;
create policy "Owners read their move trees" on public.move_trees
  for select to authenticated
  using (owner_id = (select auth.uid()));

grant insert (folder_id, name, side, moves) on table public.move_trees to authenticated;
create policy "Owners create their move trees" on public.move_trees
  for insert to authenticated
  with check (owner_id = (select auth.uid()));

-- Moves go through move_move_tree, which renumbers both the old and new siblings.
grant update (name, side, moves) on table public.move_trees to authenticated;
create policy "Owners update their move trees" on public.move_trees
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

grant delete on table public.move_trees to authenticated;
create policy "Owners delete their move trees" on public.move_trees
  for delete to authenticated
  using (owner_id = (select auth.uid()));

create function public.enforce_move_trees_per_owner_limit()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  -- Serialises inserts per owner, so concurrent ones cannot all pass the count.
  perform pg_advisory_xact_lock(hashtext('public.move_trees'), hashtext(new.owner_id::text));

  if (select count(*) from public.move_trees where owner_id = new.owner_id) >= 500 then
    raise exception 'A user can have at most 500 move trees'
      using errcode = 'check_violation';
  end if;

  return new;
end;
$$;
revoke all on function public.enforce_move_trees_per_owner_limit() from public, anon, authenticated;

create trigger enforce_move_trees_per_owner_limit
  before insert on public.move_trees
  for each row execute function public.enforce_move_trees_per_owner_limit();

create function public.append_move_tree_position()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  -- Serialises position changes among one owner's siblings in a folder (or the root), across folders and move
  -- trees. The reorder RPC must take this same key, after the per-owner lock, so the two cannot deadlock.
  perform pg_advisory_xact_lock(
    hashtextextended('siblings:' || new.owner_id || ':' || coalesce(new.folder_id::text, 'root'), 0)
  );

  select coalesce(max(position) + 1, 0) into new.position
  from public.move_trees
  where owner_id = new.owner_id and folder_id is not distinct from new.folder_id;

  return new;
end;
$$;
revoke all on function public.append_move_tree_position() from public, anon, authenticated;

-- Named to fire after enforce_move_trees_per_owner_limit, which takes the per-owner lock.
create trigger set_move_tree_position
  before insert on public.move_trees
  for each row execute function public.append_move_tree_position();

create function public.validate_move_tree_moves()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if jsonb_typeof(new.moves) <> 'array' or octet_length(new.moves::text) > 512 * 1024 then
    raise exception 'Moves must be an array of at most 512 KB'
      using errcode = 'check_violation';
  end if;

  -- A move at ply n is nested 2n - 1 levels deep. Checked first, so the checks below never recurse deeper.
  if jsonb_path_exists(new.moves, 'strict $.**{1201}') then
    raise exception 'A line can be at most 600 plies'
      using errcode = 'check_violation';
  end if;

  if jsonb_path_exists(new.moves, 'strict $.** ? (@.type() == "array")[*] ? (@.type() != "object")')
    -- A missing key is an error in strict mode, which makes the condition unknown rather than false.
    or jsonb_path_exists(new.moves, 'strict $.** ? (@.type() == "object")
      ? ((@.san.type() == "string" && @.children.type() == "array") is unknown
        || !(@.san.type() == "string" && @.children.type() == "array"))')
    or jsonb_path_exists(new.moves, 'strict $.** ? (@.type() == "object").keyvalue()
      ? (@.key != "san" && @.key != "children")')
  then
    raise exception 'Every move must be a string san and a children array'
      using errcode = 'check_violation';
  end if;

  if jsonb_array_length(
    jsonb_path_query_array(new.moves, 'strict $.** ? (@.type() == "object" && @.children.size() == 0).san')
  ) > 1000 then
    raise exception 'Moves can have at most 1000 lines'
      using errcode = 'check_violation';
  end if;

  return new;
end;
$$;
revoke all on function public.validate_move_tree_moves() from public, anon, authenticated;

create trigger validate_move_tree_moves
  before insert or update of moves on public.move_trees
  for each row execute function public.validate_move_tree_moves();

-- Moves a move tree to position (clamped) among folder_id's move trees, or the top level's when null. Both the old
-- and new siblings are renumbered from 0, which also closes gaps left by deletes.
create function public.move_move_tree(id uuid, folder_id uuid, "position" int)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  owner uuid := auth.uid();
  old_folder_id uuid;
  sibling_key text;
begin
  -- The same per-owner lock as the insert trigger, so it is always taken first.
  perform pg_advisory_xact_lock(hashtext('public.move_trees'), hashtext(owner::text));

  select t.folder_id into old_folder_id
  from public.move_trees as t
  where t.id = move_move_tree.id and t.owner_id = owner;

  if not found or (
    move_move_tree.folder_id is not null
    and not exists (select from public.folders as f where f.id = move_move_tree.folder_id and f.owner_id = owner)
  ) then
    raise exception 'Not found' using errcode = 'no_data_found';
  end if;

  -- The insert triggers' sibling key, in sorted order so two moves cannot deadlock.
  for sibling_key in
    select distinct key
    from unnest(array[old_folder_id::text, move_move_tree.folder_id::text]) as parent,
      lateral (select 'siblings:' || owner || ':' || coalesce(parent, 'root')) as keys (key)
    order by key
  loop
    perform pg_advisory_xact_lock(hashtextextended(sibling_key, 0));
  end loop;

  update public.move_trees as t
  set folder_id = move_move_tree.folder_id
  where t.id = move_move_tree.id;

  update public.move_trees as t
  set "position" = numbered.position
  from (
    select ranked.id, row_number() over (
      partition by ranked.folder_id order by ranked.sort_key, ranked.id = move_move_tree.id desc
    ) - 1 as "position"
    from (
      select s.id, s.folder_id,
        case when s.id = move_move_tree.id then move_move_tree.position
          else row_number() over (partition by s.folder_id, s.id = move_move_tree.id order by s.position, s.id) - 1
        end as sort_key
      from public.move_trees as s
      where s.owner_id = owner
        and (s.folder_id is not distinct from old_folder_id or s.folder_id is not distinct from move_move_tree.folder_id)
    ) as ranked
  ) as numbered
  where t.id = numbered.id;
end;
$$;
revoke all on function public.move_move_tree(uuid, uuid, int) from public, anon, authenticated;

grant execute on function public.move_move_tree(uuid, uuid, int) to authenticated;
