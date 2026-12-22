create table public.folders (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  parent_id uuid check (parent_id <> id),
  name text not null check (name = trim(name) and char_length(name) between 1 and 100),
  created_at timestamptz not null default now(),
  -- Set by append_folder_position on insert, then by move_folder.
  position int not null check (position >= 0),
  -- Target of move_trees' (folder_id, owner_id) and folders' (parent_id, owner_id) foreign keys.
  unique (id, owner_id),
  -- Deferred, so a reorder can pass through duplicates within one transaction. Also the (owner_id, parent_id) index.
  unique nulls not distinct (owner_id, parent_id, position) deferrable initially deferred,
  -- Keeps a folder out of another user's folder. A null parent_id puts it at the root.
  foreign key (parent_id, owner_id) references public.folders (id, owner_id) on delete cascade
);

alter table public.folders enable row level security;
revoke all on table public.folders from anon, authenticated;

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

create function public.enforce_folders_per_owner_limit()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  -- Serialises inserts per owner, so concurrent ones cannot all pass the count.
  perform pg_advisory_xact_lock(hashtext('public.folders'), hashtext(new.owner_id::text));

  if (select count(*) from public.folders where owner_id = new.owner_id) >= 100 then
    raise exception 'A user can have at most 100 folders'
      using errcode = 'check_violation';
  end if;

  return new;
end;
$$;
revoke all on function public.enforce_folders_per_owner_limit() from public, anon, authenticated;

create trigger enforce_folders_per_owner_limit
  before insert on public.folders
  for each row execute function public.enforce_folders_per_owner_limit();

create function public.append_folder_position()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  -- Serialises position changes among one owner's siblings in a folder (or the root), across folders and move
  -- trees. The reorder RPC must take this same key, after the per-owner lock, so the two cannot deadlock.
  perform pg_advisory_xact_lock(
    hashtextextended('siblings:' || new.owner_id || ':' || coalesce(new.parent_id::text, 'root'), 0)
  );

  select coalesce(max(position) + 1, 0) into new.position
  from public.folders
  where owner_id = new.owner_id and parent_id is not distinct from new.parent_id;

  return new;
end;
$$;
revoke all on function public.append_folder_position() from public, anon, authenticated;

-- Named to fire after enforce_folders_per_owner_limit, which takes the per-owner lock.
create trigger set_folder_position
  before insert on public.folders
  for each row execute function public.append_folder_position();

create function public.validate_folder_nesting()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  ancestor_id uuid := new.parent_id;
  depth int;
begin
  -- Serialises moves per owner, so two concurrent ones cannot form a cycle between them.
  perform pg_advisory_xact_lock(hashtext('public.folders'), hashtext(new.owner_id::text));

  with recursive subtree (id, height) as (
    select new.id, 1
    union all
    select folders.id, subtree.height + 1
    from public.folders join subtree on folders.parent_id = subtree.id
  )
  select max(height) into depth from subtree;

  while ancestor_id is not null loop
    if ancestor_id = new.id then
      raise exception 'A folder cannot be inside itself'
        using errcode = 'check_violation';
    end if;

    depth := depth + 1;
    if depth > 10 then
      raise exception 'Folders can be nested at most 10 deep'
        using errcode = 'check_violation';
    end if;

    select parent_id into ancestor_id from public.folders where id = ancestor_id;
  end loop;

  return new;
end;
$$;
revoke all on function public.validate_folder_nesting() from public, anon, authenticated;

create trigger validate_folder_nesting
  before insert or update of parent_id on public.folders
  for each row execute function public.validate_folder_nesting();

-- Moves a folder to position (clamped) among parent_id's folders, or the root's when null. Both the old and new
-- siblings are renumbered from 0, which also closes gaps left by deletes.
create function public.move_folder(id uuid, parent_id uuid, "position" int)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  owner uuid := auth.uid();
  old_parent_id uuid;
  sibling_key text;
begin
  -- The same per-owner lock as the insert and nesting triggers, so it is always taken first.
  perform pg_advisory_xact_lock(hashtext('public.folders'), hashtext(owner::text));

  select f.parent_id into old_parent_id
  from public.folders as f
  where f.id = move_folder.id and f.owner_id = owner;

  if not found or (
    move_folder.parent_id is not null
    and not exists (select from public.folders as f where f.id = move_folder.parent_id and f.owner_id = owner)
  ) then
    raise exception 'Not found' using errcode = 'no_data_found';
  end if;

  -- The insert triggers' sibling key, in sorted order so two moves cannot deadlock.
  for sibling_key in
    select distinct key
    from unnest(array[old_parent_id::text, move_folder.parent_id::text]) as parent,
      lateral (select 'siblings:' || owner || ':' || coalesce(parent, 'root')) as keys (key)
    order by key
  loop
    perform pg_advisory_xact_lock(hashtextextended(sibling_key, 0));
  end loop;

  -- Runs validate_folder_nesting.
  update public.folders as f
  set parent_id = move_folder.parent_id
  where f.id = move_folder.id;

  update public.folders as f
  set "position" = numbered.position
  from (
    select ranked.id, row_number() over (
      partition by ranked.parent_id order by ranked.sort_key, ranked.id = move_folder.id desc
    ) - 1 as "position"
    from (
      select s.id, s.parent_id,
        case when s.id = move_folder.id then move_folder.position
          else row_number() over (partition by s.parent_id, s.id = move_folder.id order by s.position, s.id) - 1
        end as sort_key
      from public.folders as s
      where s.owner_id = owner
        and (s.parent_id is not distinct from old_parent_id or s.parent_id is not distinct from move_folder.parent_id)
    ) as ranked
  ) as numbered
  where f.id = numbered.id;
end;
$$;
revoke all on function public.move_folder(uuid, uuid, int) from public, anon, authenticated;

grant execute on function public.move_folder(uuid, uuid, int) to authenticated;
