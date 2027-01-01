-- Changing start_fen bumps the version too, so an editor still on the old start position can't save over the new one.
drop trigger bump_moves_version on public.move_trees;

create trigger bump_moves_version
  before update of moves, start_fen on public.move_trees
  for each row
  when (old.moves is distinct from new.moves or old.start_fen is distinct from new.start_fen)
  execute function public.bump_moves_version();

-- Saves a start FEN (null is the normal start position) with the moves that still fit it, and returns the new version.
-- Refused unless moves_version is still the stored one. A change that is already stored is accepted at any version, so
-- it can be repeated when its response was lost. Doesn't check that the moves are legal from the position.
-- Definer, as clients can't update start_fen on its own.
create function public.change_start_fen(id uuid, start_fen text, moves jsonb, moves_version int)
returns int
language plpgsql
security definer
set search_path = ''
as $$
declare
  owner uuid := auth.uid();
  saved_version int;
begin
  -- One statement, so a concurrent save makes this one recheck the version once the row is unlocked.
  update public.move_trees as t
  set start_fen = change_start_fen.start_fen, moves = change_start_fen.moves
  where t.id = change_start_fen.id
    and t.owner_id = owner
    and (
      t.moves_version = change_start_fen.moves_version
      or (t.start_fen is not distinct from change_start_fen.start_fen and t.moves = change_start_fen.moves)
    )
  returning t.moves_version into saved_version;

  if found then
    return saved_version;
  end if;

  if not exists (select from public.move_trees as t where t.id = change_start_fen.id and t.owner_id = owner) then
    raise exception 'Not found' using errcode = 'no_data_found';
  end if;

  -- PostgREST answers PT409 with a 409 Conflict.
  raise exception 'Moves have changed since they were loaded' using errcode = 'PT409';
end;
$$;
revoke all on function public.change_start_fen(uuid, text, jsonb, int) from public, anon, authenticated;

grant execute on function public.change_start_fen(uuid, text, jsonb, int) to authenticated;
