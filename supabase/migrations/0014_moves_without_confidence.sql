-- Confidence is folded from training events by get_confidences (0013), so move JSON no longer holds it.
-- The confidence already stored is discarded, not carried into training_events.
create function public.moves_without_confidence(moves jsonb)
returns jsonb
language plpgsql
immutable
set search_path = ''
as $$
begin
  return coalesce(
    (
      select jsonb_agg(
        jsonb_build_object('san', move -> 'san', 'children', public.moves_without_confidence(move -> 'children'))
        order by ordinality
      )
      from jsonb_array_elements(moves) with ordinality as moves_in_order (move, ordinality)
    ),
    '[]'::jsonb
  );
end;
$$;

update public.move_trees
set moves = public.moves_without_confidence(moves)
where jsonb_path_exists(moves, 'strict $.** ? (@.type() == "object" && exists(@.confidence))');

drop function public.moves_without_confidence(jsonb);

-- Same checks as 0003, without the optional confidence.
create or replace function public.validate_move_tree_moves()
returns trigger
language plpgsql
set search_path = ''
as $$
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
$$;
