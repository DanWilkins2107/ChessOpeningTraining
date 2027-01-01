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
-- Accessed by functions:
--   enforce_feedback_rate_limit (definer)

grant insert (category, text) on table public.feedback to authenticated;
create policy "Owners submit their feedback" on public.feedback
  for insert to authenticated
  with check (owner_id = (select auth.uid()));
