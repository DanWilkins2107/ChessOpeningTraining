type Schemas = Record<string, string>;

interface SchemaFunction {
  entry: string;
  tables: Set<string>;
}

const HEADER = '-- Accessed by functions:';
const NO_ACCESS = 'none';

const BLOCK = new RegExp(`^${HEADER}(.*(?:\\n--   .*)*)`, 'm');
const COMMENT = /--.*$/gm;
// Bodies are indented, so only a top-level statement starts a line with create.
const STATEMENT_START = /^(?=create )/m;
const CREATE_TABLE = /^create table public\.(\w+)/gm;
const CREATE_FUNCTION = /^create (?:or replace )?function public\.(\w+)/;
const CREATE_TRIGGER =
  /^create (?:or replace )?(?:constraint )?trigger .*? on public\.(\w+).*? execute function public\.(\w+)/s;
// Functions run with search_path = '', so they always name tables in full.
const PUBLIC_NAME = /\bpublic\.(\w+)/g;

export function repoSchemas(): Schemas {
  const files = import.meta.glob<string>('../../schemas/**/*.sql', {
    query: '?raw',
    import: 'default',
    eager: true,
  });

  return Object.fromEntries(
    Object.entries(files).map(([file, sql]) => [
      file.replace('../../', 'supabase/'),
      sql,
    ]),
  );
}

export function accessedByProblems(schemas: Schemas): string[] {
  const functions = schemaFunctions(Object.values(schemas));

  return Object.entries(schemas).flatMap(([file, sql]) =>
    tablesIn(sql).flatMap((table) => {
      const listed = listedEntries(sql);
      const actual = accessEntries(table, functions);

      return [
        ...actual
          .filter((entry) => !listed.includes(entry))
          .map((entry) => `${file}: "${HEADER}" is missing ${entry}`),
        ...listed
          .filter((entry) => !actual.includes(entry))
          .map((entry) => `${file}: "${HEADER}" wrongly lists ${entry}`),
      ];
    }),
  );
}

function schemaFunctions(sqls: string[]): SchemaFunction[] {
  const statements = sqls.flatMap((sql) =>
    sql.replace(COMMENT, '').split(STATEMENT_START),
  );
  const triggers = statements.flatMap((statement) => {
    const [, table, name] = CREATE_TRIGGER.exec(statement) ?? [];
    return name ? [{ table, name }] : [];
  });

  return statements.flatMap((statement) => {
    const name = CREATE_FUNCTION.exec(statement)?.[1];
    if (!name) return [];

    const security = /\bsecurity definer\b/.test(statement)
      ? 'definer'
      : 'invoker';
    const triggerTables = triggers
      .filter((trigger) => trigger.name === name)
      .map((trigger) => trigger.table);
    return [
      {
        entry: `${name} (${security})`,
        tables: new Set([...publicNames(statement), ...triggerTables]),
      },
    ];
  });
}

function accessEntries(table: string, functions: SchemaFunction[]): string[] {
  const entries = functions
    .filter(({ tables }) => tables.has(table))
    .map(({ entry }) => entry);
  return entries.length > 0 ? entries : [NO_ACCESS];
}

function listedEntries(sql: string): string[] {
  const block = BLOCK.exec(sql)?.[1] ?? '';
  return block
    .split('\n--')
    .map((entry) => entry.trim())
    .filter((entry) => entry !== '');
}

const tablesIn = (sql: string) =>
  [...sql.matchAll(CREATE_TABLE)].map(([, table]) => table);

const publicNames = (sql: string) =>
  [...sql.matchAll(PUBLIC_NAME)].map(([, name]) => name);
