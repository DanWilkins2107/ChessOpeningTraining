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
