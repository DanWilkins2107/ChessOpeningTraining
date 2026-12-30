-- Copies the ready-made move tree a new user picked before signing up into their account.
create function public.add_picked_move_tree()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  picked_id text := new.raw_user_meta_data ->> 'picked_move_tree_id';
begin
  insert into public.move_trees (owner_id, name, side, moves, start_fen)
  select new.id, name, side, moves, start_fen
  from public.ready_made_move_trees
  where id = picked_id;

  if not found then
    raise exception 'No ready-made move tree has the ID %', picked_id;
  end if;

  return null;
exception when others then
  -- An uncaught error would stop them signing up, so record it instead.
  insert into public.picked_move_tree_errors (user_id, message) values (new.id, sqlerrm);
  return null;
end;
$$;
revoke all on function public.add_picked_move_tree() from public, anon, authenticated;

create trigger add_picked_move_tree
  after insert on auth.users
  for each row when (new.raw_user_meta_data ? 'picked_move_tree_id')
  execute function public.add_picked_move_tree();
