-- A copy of OPENINGS and ENDGAMES (web/src/shared/readyMadeMoveTrees/readyMadeMoveTrees.constants.ts), so sign up can
-- add one to the new account. After changing those, run `npm run db:ready-made-move-trees` to write a migration that
-- updates this. move_trees checks the values when one is added.
create table public.ready_made_move_trees (
  id text primary key,
  name text not null,
  side text not null,
  moves jsonb not null,
  start_fen text
);

revoke all on table public.ready_made_move_trees from anon, authenticated;
-- Accessed by functions:
--   add_picked_move_tree (definer)
