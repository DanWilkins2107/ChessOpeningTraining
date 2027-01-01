-- Definer, because users can't read feedback, even their own.
create function public.enforce_feedback_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Serialises inserts per owner, so concurrent ones cannot all pass the count.
  perform pg_advisory_xact_lock(hashtext('public.feedback'), hashtext(new.owner_id::text));

  if (
    select count(*)
    from public.feedback
    where owner_id = new.owner_id and created_at > now() - interval '24 hours'
  ) >= 10 then
    raise exception 'A user can send feedback at most 10 times in 24 hours'
      using errcode = 'PT429';
  end if;

  return new;
end;
$$;
revoke all on function public.enforce_feedback_rate_limit() from public, anon, authenticated;

create trigger enforce_feedback_rate_limit
  before insert on public.feedback
  for each row execute function public.enforce_feedback_rate_limit();
