-- The append triggers always overwrite position on insert. The default only tells clients, and the generated types,
-- that inserts may leave it out.
alter table public.folders alter column position set default 0;
alter table public.move_trees alter column position set default 0;
