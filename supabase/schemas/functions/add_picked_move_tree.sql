-- Adds the ready-made move tree the caller picked before signing up, clears the pick, and returns the new move tree's
-- ID. Returns null, adding nothing, when they have no pick.
create function public.add_picked_move_tree(name text, side text, moves jsonb, start_fen text default null)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  move_tree_id uuid;
begin
  -- Clearing the pick first locks the user, so a concurrent call waits, then finds no pick. If the insert fails, the
  -- pick is kept.
  update auth.users as u
  set raw_user_meta_data = u.raw_user_meta_data - 'picked_move_tree_id'
  where u.id = auth.uid() and u.raw_user_meta_data ? 'picked_move_tree_id';

  if not found then
    return null;
  end if;

  insert into public.move_trees (owner_id, name, side, moves, start_fen)
  values (
    auth.uid(),
    add_picked_move_tree.name,
    add_picked_move_tree.side,
    add_picked_move_tree.moves,
    add_picked_move_tree.start_fen
  )
  returning id into move_tree_id;

  return move_tree_id;
end;
$$;
revoke all on function public.add_picked_move_tree(text, text, jsonb, text) from public, anon, authenticated;

grant execute on function public.add_picked_move_tree(text, text, jsonb, text) to authenticated;
