alter table public.move_trees
  add column start_fen text check (
    start_fen ~ '^[1-8pnbrqkPNBRQK]{1,8}(/[1-8pnbrqkPNBRQK]{1,8}){7} [wb] (-|KQ?k?q?|Qk?q?|kq?|q) (-|[a-h][36]) (0|[1-9][0-9]{0,3}) [1-9][0-9]{0,3}$'
  );

grant insert (start_fen) on table public.move_trees to authenticated;
