-- Why add_picked_move_tree couldn't add the move tree a new user picked. Only read from the Supabase dashboard.
create table public.picked_move_tree_errors (
  user_id uuid primary key references auth.users on delete cascade,
  message text not null,
  created_at timestamptz not null default now()
);

revoke all on table public.picked_move_tree_errors from anon, authenticated;
-- Accessed by functions:
--   add_picked_move_tree (definer)
