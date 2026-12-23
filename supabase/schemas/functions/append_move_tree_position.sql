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
