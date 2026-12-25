-- No ids, null or empty, means every move tree the caller owns. Ids that match none of theirs are left out.
create function public.get_move_trees(ids uuid[] default null)
returns table (id uuid, side text, moves jsonb)
language sql
stable
security invoker
set search_path = ''
as $$
  select trees.id, trees.side, trees.moves
  from public.move_trees trees
  where trees.owner_id = (select auth.uid())
    and (coalesce(cardinality(ids), 0) = 0 or trees.id = any (ids));
$$;
revoke all on function public.get_move_trees(uuid[]) from public, anon, authenticated;

grant execute on function public.get_move_trees(uuid[]) to authenticated;
