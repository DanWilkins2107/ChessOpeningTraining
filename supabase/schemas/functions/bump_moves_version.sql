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
  before update of moves, start_fen on public.move_trees
  for each row
  when (old.moves is distinct from new.moves or old.start_fen is distinct from new.start_fen)
  execute function public.bump_moves_version();
