-- Set by bump_moves_version, so save_moves can refuse a save based on out-of-date moves.
alter table public.move_trees
  add column moves_version int not null default 0 check (moves_version >= 0);

create function public.bump_moves_version()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.moves_version := old.moves_version + 1;
  return new;
end;
$$;
revoke all on function public.bump_moves_version() from public, anon, authenticated;

create trigger bump_moves_version
  before update of moves on public.move_trees
  for each row
  when (old.moves is distinct from new.moves)
  execute function public.bump_moves_version();

-- Saves moves only if moves_version is still the stored one, and returns the new version. Moves that are already
-- stored are accepted at any version, so a save can be repeated when its response was lost.
create function public.save_moves(id uuid, moves jsonb, moves_version int)
returns int
language plpgsql
security invoker
set search_path = ''
as $$
declare
  saved_version int;
begin
  -- One statement, so a concurrent save makes this one recheck the version once the row is unlocked.
  update public.move_trees as t
  set moves = save_moves.moves
  where t.id = save_moves.id
    and (t.moves_version = save_moves.moves_version or t.moves = save_moves.moves)
  returning t.moves_version into saved_version;

  if found then
    return saved_version;
  end if;

  if not exists (select from public.move_trees as t where t.id = save_moves.id) then
    raise exception 'Not found' using errcode = 'no_data_found';
  end if;

  -- PostgREST answers PT409 with a 409 Conflict.
  raise exception 'Moves have changed since they were loaded' using errcode = 'PT409';
end;
$$;
revoke all on function public.save_moves(uuid, jsonb, int) from public, anon, authenticated;

grant execute on function public.save_moves(uuid, jsonb, int) to authenticated;
