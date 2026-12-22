SET local check_function_bodies = off;

CREATE TABLE "public"."daily_tests" (
  "owner_id"   uuid     NOT NULL DEFAULT auth.uid(),
  "day"        date     NOT NULL,
  "lines"      jsonb    NOT NULL,
  "line_index" smallint NOT NULL DEFAULT 0,
  "move_index" smallint NOT NULL DEFAULT 0,
  "results"    jsonb    NOT NULL DEFAULT '[]'::jsonb,
  "score"      smallint,
  CONSTRAINT "daily_tests_check" CHECK (((score IS NULL) OR (line_index = 10))),
  CONSTRAINT "daily_tests_line_index_check" CHECK (((line_index >= 0) AND (line_index <= 10))),
  CONSTRAINT "daily_tests_lines_check" CHECK (
CASE
    WHEN (jsonb_typeof(lines) = 'array'::text) THEN ((jsonb_array_length(lines) = 10) AND (octet_length((lines)::text) < (256 * 1024)))
    ELSE false
END),
  CONSTRAINT "daily_tests_move_index_check" CHECK (((move_index >= 0) AND (move_index <= 600))),
  CONSTRAINT "daily_tests_results_check" CHECK (((jsonb_typeof(results) = 'array'::text) AND (octet_length((results)::text) < (64 * 1024)))),
  CONSTRAINT "daily_tests_score_check" CHECK (((score >= 0) AND (score <= 100))),
  CONSTRAINT "daily_tests_pkey" PRIMARY KEY (owner_id, day)
);

ALTER TABLE "public"."daily_tests"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."folders" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "owner_id"   uuid                     NOT NULL DEFAULT auth.uid(),
  "parent_id"  uuid,
  "name"       text                     NOT NULL,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "position"   integer                  NOT NULL,
  CONSTRAINT "folders_check" CHECK ((parent_id <> id)),
  CONSTRAINT "folders_name_check" CHECK (((name = TRIM(BOTH FROM name)) AND ((char_length(name) >= 1) AND (char_length(name) <= 100)))),
  CONSTRAINT "folders_pkey" PRIMARY KEY (id),
  CONSTRAINT "folders_position_check" CHECK (("position" >= 0)),
  CONSTRAINT "folders_id_owner_id_key" UNIQUE (id, owner_id),
  CONSTRAINT "folders_owner_id_parent_id_position_key" UNIQUE NULLS NOT DISTINCT (owner_id, parent_id, "position") DEFERRABLE INITIALLY DEFERRED
);

ALTER TABLE "public"."folders"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."move_trees" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "owner_id"   uuid                     NOT NULL DEFAULT auth.uid(),
  "folder_id"  uuid,
  "name"       text                     NOT NULL,
  "side"       text                     NOT NULL,
  "moves"      jsonb                    NOT NULL DEFAULT '[]'::jsonb,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "position"   integer                  NOT NULL,
  CONSTRAINT "move_trees_name_check" CHECK (((name = TRIM(BOTH FROM name)) AND ((char_length(name) >= 1) AND (char_length(name) <= 100)))),
  CONSTRAINT "move_trees_pkey" PRIMARY KEY (id),
  CONSTRAINT "move_trees_position_check" CHECK (("position" >= 0)),
  CONSTRAINT "move_trees_side_check" CHECK ((side = ANY (ARRAY['white'::text, 'black'::text]))),
  CONSTRAINT "move_trees_owner_id_folder_id_position_key" UNIQUE NULLS NOT DISTINCT (owner_id, folder_id, "position") DEFERRABLE INITIALLY DEFERRED
);

ALTER TABLE "public"."move_trees"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."profiles" (
  "user_id"         uuid    NOT NULL DEFAULT auth.uid(),
  "animate_pieces"  boolean NOT NULL DEFAULT true,
  "show_move_hints" boolean NOT NULL DEFAULT true,
  CONSTRAINT "profiles_pkey" PRIMARY KEY (user_id)
);

ALTER TABLE "public"."profiles"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."training_days" (
  "owner_id"      uuid    NOT NULL,
  "day"           date    NOT NULL,
  "moves_trained" integer NOT NULL DEFAULT 0,
  CONSTRAINT "training_days_moves_trained_check" CHECK (((moves_trained >= 0) AND (moves_trained <= 100000))),
  CONSTRAINT "training_days_pkey" PRIMARY KEY (owner_id, day)
);

ALTER TABLE "public"."training_days"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."training_events" (
  "id"         bigint                   GENERATED ALWAYS AS IDENTITY NOT NULL,
  "owner_id"   uuid                     NOT NULL,
  "side"       text                     NOT NULL,
  "position"   text                     NOT NULL,
  "san"        text                     NOT NULL,
  "correct"    boolean                  NOT NULL,
  "day"        date                     NOT NULL,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "training_events_pkey" PRIMARY KEY (id),
  CONSTRAINT "training_events_position_check" CHECK (("position" ~ '^[1-8pnbrqkPNBRQK]{1,8}(/[1-8pnbrqkPNBRQK]{1,8}){7} [wb] (-|KQ?k?q?|Qk?q?|kq?|q) (-|[a-h][36])$'::text)),
  CONSTRAINT "training_events_san_check" CHECK ((san ~ '^(O-O(-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?)[+#]?$'::text)),
  CONSTRAINT "training_events_side_check" CHECK ((side = ANY (ARRAY['white'::text, 'black'::text])))
);

ALTER TABLE "public"."training_events"
  ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.add_training_result (
  confidence     integer,
  correct        boolean,
  max_confidence integer
)
  RETURNS integer
  LANGUAGE sql
  IMMUTABLE
  SET search_path TO ''
  AS $function$
  select least(max_confidence, greatest(0, confidence + case when correct then 1 else -1 end));
$function$;

CREATE OR REPLACE FUNCTION public.append_folder_position()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  SET search_path TO ''
  AS $function$
begin
  -- Serialises position changes among one owner's siblings in a folder (or the root), across folders and move
  -- trees. The reorder RPC must take this same key, after the per-owner lock, so the two cannot deadlock.
  perform pg_advisory_xact_lock(
    hashtextextended('siblings:' || new.owner_id || ':' || coalesce(new.parent_id::text, 'root'), 0)
  );

  select coalesce(max(position) + 1, 0) into new.position
  from public.folders
  where owner_id = new.owner_id and parent_id is not distinct from new.parent_id;

  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.append_move_tree_position()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  SET search_path TO ''
  AS $function$
begin
  -- Serialises position changes among one owner's siblings in a folder (or the root), across folders and move
  -- trees. The reorder RPC must take this same key, after the per-owner lock, so the two cannot deadlock.
  perform pg_advisory_xact_lock(
    hashtextextended('siblings:' || new.owner_id || ':' || coalesce(new.folder_id::text, 'root'), 0)
  );

  select coalesce(max(position) + 1, 0) into new.position
  from public.move_trees
  where owner_id = new.owner_id and folder_id is not distinct from new.folder_id;

  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.delete_own_account()
  RETURNS void
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
begin
  -- A stolen session alone must not be enough: the caller has to have entered
  -- their password in the last 5 minutes.
  if not exists (
    select 1
    from jsonb_array_elements(auth.jwt() -> 'amr') as entry
    where entry ->> 'method' = 'password'
      and (entry ->> 'timestamp')::bigint >= extract(epoch from now()) - 300
  ) then
    raise exception 'Confirm your password to delete your account'
      using errcode = 'insufficient_privilege';
  end if;

  delete from auth.users where id = (select auth.uid());
end;
$function$;

CREATE OR REPLACE FUNCTION public.enforce_folders_per_owner_limit()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  SET search_path TO ''
  AS $function$
begin
  -- Serialises inserts per owner, so concurrent ones cannot all pass the count.
  perform pg_advisory_xact_lock(hashtext('public.folders'), hashtext(new.owner_id::text));

  if (select count(*) from public.folders where owner_id = new.owner_id) >= 100 then
    raise exception 'A user can have at most 100 folders'
      using errcode = 'check_violation';
  end if;

  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.enforce_move_trees_per_owner_limit()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  SET search_path TO ''
  AS $function$
begin
  -- Serialises inserts per owner, so concurrent ones cannot all pass the count.
  perform pg_advisory_xact_lock(hashtext('public.move_trees'), hashtext(new.owner_id::text));

  if (select count(*) from public.move_trees where owner_id = new.owner_id) >= 500 then
    raise exception 'A user can have at most 500 move trees'
      using errcode = 'check_violation';
  end if;

  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.get_confidences()
  RETURNS TABLE (
    side       text,
    "position" text,
    san        text,
    confidence integer
  )
  LANGUAGE sql
  STABLE
  SET search_path TO ''
  AS $function$
  select
    events.side,
    events.position,
    events.san,
    public.fold_confidence(
      events.correct,
      case when split_part(events.position, ' ', 2) = left(events.side, 1) then 5 else 2 end
      order by events.id
    )
  from public.training_events events
  where events.owner_id = (select auth.uid())
  group by events.side, events.position, events.san;
$function$;

CREATE OR REPLACE FUNCTION public.get_repertoire()
  RETURNS jsonb
  LANGUAGE sql
  STABLE
  SET search_path TO ''
  AS $function$
  select jsonb_build_object(
    'folders', coalesce((
      select jsonb_agg(
        jsonb_build_object('id', id, 'name', name, 'parent_id', parent_id) order by position, id
      )
      from public.folders
      where owner_id = (select auth.uid())
    ), '[]'),
    'move_trees', coalesce((
      select jsonb_agg(
        jsonb_build_object('id', id, 'name', name, 'side', side, 'folder_id', folder_id) order by position, id
      )
      from public.move_trees
      where owner_id = (select auth.uid())
    ), '[]')
  );
$function$;

CREATE OR REPLACE FUNCTION public.move_folder (
  id         uuid,
  parent_id  uuid,
  "position" integer
)
  RETURNS void
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
declare
  owner uuid := auth.uid();
  old_parent_id uuid;
  sibling_key text;
begin
  -- The same per-owner lock as the insert and nesting triggers, so it is always taken first.
  perform pg_advisory_xact_lock(hashtext('public.folders'), hashtext(owner::text));

  select f.parent_id into old_parent_id
  from public.folders as f
  where f.id = move_folder.id and f.owner_id = owner;

  if not found or (
    move_folder.parent_id is not null
    and not exists (select from public.folders as f where f.id = move_folder.parent_id and f.owner_id = owner)
  ) then
    raise exception 'Not found' using errcode = 'no_data_found';
  end if;

  -- The insert triggers' sibling key, in sorted order so two moves cannot deadlock.
  for sibling_key in
    select distinct key
    from unnest(array[old_parent_id::text, move_folder.parent_id::text]) as parent,
      lateral (select 'siblings:' || owner || ':' || coalesce(parent, 'root')) as keys (key)
    order by key
  loop
    perform pg_advisory_xact_lock(hashtextextended(sibling_key, 0));
  end loop;

  -- Runs validate_folder_nesting.
  update public.folders as f
  set parent_id = move_folder.parent_id
  where f.id = move_folder.id;

  update public.folders as f
  set "position" = numbered.position
  from (
    select ranked.id, row_number() over (
      partition by ranked.parent_id order by ranked.sort_key, ranked.id = move_folder.id desc
    ) - 1 as "position"
    from (
      select s.id, s.parent_id,
        case when s.id = move_folder.id then move_folder.position
          else row_number() over (partition by s.parent_id, s.id = move_folder.id order by s.position, s.id) - 1
        end as sort_key
      from public.folders as s
      where s.owner_id = owner
        and (s.parent_id is not distinct from old_parent_id or s.parent_id is not distinct from move_folder.parent_id)
    ) as ranked
  ) as numbered
  where f.id = numbered.id;
end;
$function$;

CREATE OR REPLACE FUNCTION public.move_move_tree (
  id         uuid,
  folder_id  uuid,
  "position" integer
)
  RETURNS void
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO ''
  AS $function$
declare
  owner uuid := auth.uid();
  old_folder_id uuid;
  sibling_key text;
begin
  -- The same per-owner lock as the insert trigger, so it is always taken first.
  perform pg_advisory_xact_lock(hashtext('public.move_trees'), hashtext(owner::text));

  select t.folder_id into old_folder_id
  from public.move_trees as t
  where t.id = move_move_tree.id and t.owner_id = owner;

  if not found or (
    move_move_tree.folder_id is not null
    and not exists (select from public.folders as f where f.id = move_move_tree.folder_id and f.owner_id = owner)
  ) then
    raise exception 'Not found' using errcode = 'no_data_found';
  end if;

  -- The insert triggers' sibling key, in sorted order so two moves cannot deadlock.
  for sibling_key in
    select distinct key
    from unnest(array[old_folder_id::text, move_move_tree.folder_id::text]) as parent,
      lateral (select 'siblings:' || owner || ':' || coalesce(parent, 'root')) as keys (key)
    order by key
  loop
    perform pg_advisory_xact_lock(hashtextextended(sibling_key, 0));
  end loop;

  update public.move_trees as t
  set folder_id = move_move_tree.folder_id
  where t.id = move_move_tree.id;

  update public.move_trees as t
  set "position" = numbered.position
  from (
    select ranked.id, row_number() over (
      partition by ranked.folder_id order by ranked.sort_key, ranked.id = move_move_tree.id desc
    ) - 1 as "position"
    from (
      select s.id, s.folder_id,
        case when s.id = move_move_tree.id then move_move_tree.position
          else row_number() over (partition by s.folder_id, s.id = move_move_tree.id order by s.position, s.id) - 1
        end as sort_key
      from public.move_trees as s
      where s.owner_id = owner
        and (s.folder_id is not distinct from old_folder_id or s.folder_id is not distinct from move_move_tree.folder_id)
    ) as ranked
  ) as numbered
  where t.id = numbered.id;
end;
$function$;

CREATE OR REPLACE FUNCTION public.validate_folder_nesting()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  SET search_path TO ''
  AS $function$
declare
  ancestor_id uuid := new.parent_id;
  depth int;
begin
  -- Serialises moves per owner, so two concurrent ones cannot form a cycle between them.
  perform pg_advisory_xact_lock(hashtext('public.folders'), hashtext(new.owner_id::text));

  with recursive subtree (id, height) as (
    select new.id, 1
    union all
    select folders.id, subtree.height + 1
    from public.folders join subtree on folders.parent_id = subtree.id
  )
  select max(height) into depth from subtree;

  while ancestor_id is not null loop
    if ancestor_id = new.id then
      raise exception 'A folder cannot be inside itself'
        using errcode = 'check_violation';
    end if;

    depth := depth + 1;
    if depth > 10 then
      raise exception 'Folders can be nested at most 10 deep'
        using errcode = 'check_violation';
    end if;

    select parent_id into ancestor_id from public.folders where id = ancestor_id;
  end loop;

  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.validate_move_tree_moves()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  SET search_path TO ''
  AS $function$
begin
  if jsonb_typeof(new.moves) <> 'array' or octet_length(new.moves::text) > 512 * 1024 then
    raise exception 'Moves must be an array of at most 512 KB'
      using errcode = 'check_violation';
  end if;

  -- A move at ply n is nested 2n - 1 levels deep. Checked first, so the checks below never recurse deeper.
  if jsonb_path_exists(new.moves, 'strict $.**{1201}') then
    raise exception 'A line can be at most 600 plies'
      using errcode = 'check_violation';
  end if;

  if jsonb_path_exists(new.moves, 'strict $.** ? (@.type() == "array")[*] ? (@.type() != "object")')
    -- A missing key is an error in strict mode, which makes the condition unknown rather than false.
    or jsonb_path_exists(new.moves, 'strict $.** ? (@.type() == "object")
      ? ((@.san.type() == "string" && @.children.type() == "array") is unknown
        || !(@.san.type() == "string" && @.children.type() == "array"))')
    or jsonb_path_exists(new.moves, 'strict $.** ? (@.type() == "object").keyvalue()
      ? (@.key != "san" && @.key != "children")')
  then
    raise exception 'Every move must be a string san and a children array'
      using errcode = 'check_violation';
  end if;

  if jsonb_array_length(
    jsonb_path_query_array(new.moves, 'strict $.** ? (@.type() == "object" && @.children.size() == 0).san')
  ) > 1000 then
    raise exception 'Moves can have at most 1000 lines'
      using errcode = 'check_violation';
  end if;

  return new;
end;
$function$;

CREATE AGGREGATE "public"."fold_confidence"("correct" boolean, "max_confidence" integer) (
  SFUNC    = public.add_training_result,
  STYPE    = integer,
  INITCOND = '0'
);

ALTER TABLE "public"."training_days"
  ADD CONSTRAINT "training_days_owner_id_fkey" FOREIGN KEY (owner_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE "public"."training_events"
  ADD CONSTRAINT "training_events_owner_id_fkey" FOREIGN KEY (owner_id) REFERENCES auth.users(id) ON DELETE CASCADE;

CREATE INDEX training_events_owner_id_side_id_idx ON public.training_events USING btree (owner_id, side, id);

CREATE TRIGGER enforce_folders_per_owner_limit
  BEFORE INSERT ON public.folders
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_folders_per_owner_limit();

CREATE TRIGGER set_folder_position
  BEFORE INSERT ON public.folders
  FOR EACH ROW
  EXECUTE FUNCTION public.append_folder_position();

CREATE TRIGGER validate_folder_nesting
  BEFORE INSERT OR UPDATE OF parent_id ON public.folders
  FOR EACH ROW
  EXECUTE FUNCTION public.validate_folder_nesting();

CREATE TRIGGER enforce_move_trees_per_owner_limit
  BEFORE INSERT ON public.move_trees
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_move_trees_per_owner_limit();

CREATE TRIGGER set_move_tree_position
  BEFORE INSERT ON public.move_trees
  FOR EACH ROW
  EXECUTE FUNCTION public.append_move_tree_position();

CREATE TRIGGER validate_move_tree_moves
  BEFORE INSERT OR UPDATE OF moves ON public.move_trees
  FOR EACH ROW
  EXECUTE FUNCTION public.validate_move_tree_moves();

CREATE POLICY "Owners read their training days" ON "public"."training_days"
  FOR SELECT
  TO "authenticated"
  USING ((owner_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "Owners read their training events" ON "public"."training_events"
  FOR SELECT
  TO "authenticated"
  USING ((owner_id = ( SELECT auth.uid() AS uid)));

REVOKE ALL ON FUNCTION "public"."fold_confidence"(boolean, integer) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."fold_confidence"(boolean, integer) TO "authenticated", "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."add_training_result"(integer, boolean, integer) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."add_training_result"(integer, boolean, integer) TO "authenticated", "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."append_folder_position"() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."append_folder_position"() TO "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."append_move_tree_position"() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."append_move_tree_position"() TO "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."delete_own_account"() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."delete_own_account"() TO "authenticated", "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."enforce_folders_per_owner_limit"() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."enforce_folders_per_owner_limit"() TO "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."enforce_move_trees_per_owner_limit"() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."enforce_move_trees_per_owner_limit"() TO "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."get_confidences"() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."get_confidences"() TO "authenticated", "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."get_repertoire"() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."get_repertoire"() TO "authenticated", "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."move_folder"(uuid, uuid, integer) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."move_folder"(uuid, uuid, integer) TO "authenticated", "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."move_move_tree"(uuid, uuid, integer) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."move_move_tree"(uuid, uuid, integer) TO "authenticated", "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."validate_folder_nesting"() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."validate_folder_nesting"() TO "postgres", "service_role";

REVOKE ALL ON FUNCTION "public"."validate_move_tree_moves"() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION "public"."validate_move_tree_moves"() TO "postgres", "service_role";

GRANT INSERT ("day") ON TABLE "public"."daily_tests" TO "authenticated";

GRANT UPDATE ("line_index") ON TABLE "public"."daily_tests" TO "authenticated";

GRANT INSERT ("lines") ON TABLE "public"."daily_tests" TO "authenticated";

GRANT UPDATE ("move_index") ON TABLE "public"."daily_tests" TO "authenticated";

GRANT UPDATE ("results") ON TABLE "public"."daily_tests" TO "authenticated";

GRANT UPDATE ("score") ON TABLE "public"."daily_tests" TO "authenticated";

GRANT SELECT ON TABLE "public"."daily_tests" TO "authenticated";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."daily_tests" TO "postgres", "service_role";

GRANT INSERT ("name"), UPDATE ("name") ON TABLE "public"."folders" TO "authenticated";

GRANT INSERT ("parent_id") ON TABLE "public"."folders" TO "authenticated";

GRANT DELETE, SELECT ON TABLE "public"."folders" TO "authenticated";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."folders" TO "postgres", "service_role";

GRANT INSERT ("folder_id") ON TABLE "public"."move_trees" TO "authenticated";

GRANT INSERT ("moves"), UPDATE ("moves") ON TABLE "public"."move_trees" TO "authenticated";

GRANT INSERT ("name"), UPDATE ("name") ON TABLE "public"."move_trees" TO "authenticated";

GRANT INSERT ("side"), UPDATE ("side") ON TABLE "public"."move_trees" TO "authenticated";

GRANT DELETE, SELECT ON TABLE "public"."move_trees" TO "authenticated";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."move_trees" TO "postgres", "service_role";

GRANT INSERT ("animate_pieces"), UPDATE ("animate_pieces") ON TABLE "public"."profiles" TO "authenticated";

GRANT INSERT ("show_move_hints"), UPDATE ("show_move_hints") ON TABLE "public"."profiles" TO "authenticated";

GRANT SELECT ON TABLE "public"."profiles" TO "authenticated";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."profiles" TO "postgres", "service_role";

GRANT SELECT ON TABLE "public"."training_days" TO "authenticated";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."training_days" TO "postgres", "service_role";

GRANT SELECT ON TABLE "public"."training_events" TO "authenticated";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."training_events" TO "postgres", "service_role";

ALTER TABLE "public"."daily_tests"
  ADD CONSTRAINT "daily_tests_owner_id_fkey" FOREIGN KEY (owner_id) REFERENCES auth.users(id) ON DELETE CASCADE;

CREATE POLICY "Owners progress their unfinished daily tests" ON "public"."daily_tests"
  FOR UPDATE
  TO "authenticated"
  USING (((owner_id = ( SELECT auth.uid() AS uid)) AND (score IS NULL)))
  WITH CHECK ((owner_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "Owners read their daily tests" ON "public"."daily_tests"
  FOR SELECT
  TO "authenticated"
  USING ((owner_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "Owners start a daily test within a day of today" ON "public"."daily_tests"
  FOR INSERT
  TO "authenticated"
  WITH CHECK (((owner_id = ( SELECT auth.uid() AS uid)) AND ((day >= (CURRENT_DATE - 1)) AND (day <= (CURRENT_DATE + 1)))));

ALTER TABLE "public"."folders"
  ADD CONSTRAINT "folders_owner_id_fkey" FOREIGN KEY (owner_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE "public"."folders"
  ADD CONSTRAINT "folders_parent_id_owner_id_fkey" FOREIGN KEY (parent_id, owner_id) REFERENCES public.folders(id, owner_id) ON DELETE CASCADE;

CREATE POLICY "Owners create their folders" ON "public"."folders"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((owner_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "Owners delete their folders" ON "public"."folders"
  FOR DELETE
  TO "authenticated"
  USING ((owner_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "Owners read their folders" ON "public"."folders"
  FOR SELECT
  TO "authenticated"
  USING ((owner_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "Owners update their folders" ON "public"."folders"
  FOR UPDATE
  TO "authenticated"
  USING ((owner_id = ( SELECT auth.uid() AS uid)))
  WITH CHECK ((owner_id = ( SELECT auth.uid() AS uid)));

ALTER TABLE "public"."move_trees"
  ADD CONSTRAINT "move_trees_folder_id_owner_id_fkey" FOREIGN KEY (folder_id, owner_id) REFERENCES public.folders(id, owner_id) ON DELETE CASCADE;

ALTER TABLE "public"."move_trees"
  ADD CONSTRAINT "move_trees_owner_id_fkey" FOREIGN KEY (owner_id) REFERENCES auth.users(id) ON DELETE CASCADE;

CREATE POLICY "Owners create their move trees" ON "public"."move_trees"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((owner_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "Owners delete their move trees" ON "public"."move_trees"
  FOR DELETE
  TO "authenticated"
  USING ((owner_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "Owners read their move trees" ON "public"."move_trees"
  FOR SELECT
  TO "authenticated"
  USING ((owner_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "Owners update their move trees" ON "public"."move_trees"
  FOR UPDATE
  TO "authenticated"
  USING ((owner_id = ( SELECT auth.uid() AS uid)))
  WITH CHECK ((owner_id = ( SELECT auth.uid() AS uid)));

ALTER TABLE "public"."profiles"
  ADD CONSTRAINT "profiles_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

CREATE POLICY "Owners create their profile" ON "public"."profiles"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((user_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "Owners read their profile" ON "public"."profiles"
  FOR SELECT
  TO "authenticated"
  USING ((user_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "Owners update their profile" ON "public"."profiles"
  FOR UPDATE
  TO "authenticated"
  USING ((user_id = ( SELECT auth.uid() AS uid)))
  WITH CHECK ((user_id = ( SELECT auth.uid() AS uid)));
