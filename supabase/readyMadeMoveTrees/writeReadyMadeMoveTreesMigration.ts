import { readdirSync, writeFileSync } from 'node:fs';
import { runnerImport } from 'vite';

type Constants =
  typeof import('../../web/src/shared/readyMadeMoveTrees/readyMadeMoveTrees.constants');

async function writeReadyMadeMoveTreesMigration() {
  const MIGRATIONS = 'supabase/migrations';

  // Node can't run the web code's enums or extensionless imports, but Vite can.
  const { module } = await runnerImport<Constants>(
    './web/src/shared/readyMadeMoveTrees/readyMadeMoveTrees.constants.ts',
  );

  const rows = [...module.OPENINGS, ...module.ENDGAMES].map(
    ({ id, name, side, moves, startFen }) =>
      JSON.stringify({ id, name, side, moves, start_fen: startFen }),
  );

  const lastMigrationNumber = Math.max(
    ...readdirSync(MIGRATIONS).map((file) => Number.parseInt(file, 10)),
  );
  const nextMigrationNumber = String(lastMigrationNumber + 1).padStart(4, '0');
  const file = `${MIGRATIONS}/${nextMigrationNumber}_update_ready_made_move_trees.sql`;

  writeFileSync(
    file,
    `-- Written by \`npm run db:ready-made-move-trees\`.
delete from public.ready_made_move_trees;

insert into public.ready_made_move_trees
select * from jsonb_populate_recordset(null::public.ready_made_move_trees, $json$[
${rows.join(',\n')}
]$json$);
`,
  );
  console.log(`Wrote ${file}`);
}

await writeReadyMadeMoveTreesMigration();
