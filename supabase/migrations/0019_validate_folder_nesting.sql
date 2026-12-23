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
