create function public.add_training_result(confidence integer, correct boolean, max_confidence integer)
returns integer
language sql
immutable
set search_path = ''
as $$
  select least(max_confidence, greatest(0, confidence + case when correct then 1 else -1 end));
$$;
revoke all on function public.add_training_result(integer, boolean, integer) from public, anon, authenticated;

grant execute on function public.add_training_result(integer, boolean, integer) to authenticated;
