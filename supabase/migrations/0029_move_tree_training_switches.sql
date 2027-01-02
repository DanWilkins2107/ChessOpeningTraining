-- Which side's moves in this tree the owner is trained on.
alter table public.move_trees
  add column train_your_moves boolean not null default true,
  add column train_opponents_moves boolean not null default true;

grant update (train_your_moves, train_opponents_moves) on table public.move_trees to authenticated;
