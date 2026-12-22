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
