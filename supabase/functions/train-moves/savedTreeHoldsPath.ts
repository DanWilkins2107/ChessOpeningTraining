import type { Sql } from 'https://deno.land/x/postgresjs@v3.4.7/mod.js';
import type { TrainingEvent } from './trainingEvent.ts';

export async function savedTreeHoldsPath(
  sql: Sql,
  userId: string,
  event: TrainingEvent,
) {
  const { moveTreeId, side, path } = event;
  const [{ found }] = await sql`
    with recursive walk (depth, nodes) as (
      select 0, moves from public.move_trees
      where id = ${moveTreeId} and owner_id = ${userId} and side = ${side}
      union all
      select walk.depth + 1, node -> 'children'
      from walk, jsonb_array_elements(walk.nodes) as node
      where walk.depth < ${path.length} and node ->> 'san' = (${path}::text[])[walk.depth + 1]
    )
    select exists (select from walk where depth = ${path.length}) as found`;
  return found === true;
}
