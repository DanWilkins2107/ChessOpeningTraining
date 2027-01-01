-- Users only add feedback. It is read in the Supabase dashboard.
create table public.feedback (
  id bigint generated always as identity primary key,
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  category text not null check (category in ('existing_feature', 'new_feature', 'bug_fix')),
  text text not null check (text = trim(text) and char_length(text) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index feedback_owner_id_created_at_idx on public.feedback (owner_id, created_at);

revoke all on table public.feedback from anon, authenticated;

grant insert (category, text) on table public.feedback to authenticated;
create policy "Owners submit their feedback" on public.feedback
  for insert to authenticated
  with check (owner_id = (select auth.uid()));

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
