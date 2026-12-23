create aggregate public.fold_confidence(correct boolean, max_confidence integer) (
  sfunc = public.add_training_result,
  stype = integer,
  initcond = '0'
);
revoke all on function public.fold_confidence(boolean, integer) from public, anon, authenticated;

grant execute on function public.fold_confidence(boolean, integer) to authenticated;
