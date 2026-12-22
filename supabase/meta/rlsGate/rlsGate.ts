import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const SQL_FOLDERS = ['supabase/schemas', 'supabase/migrations'];
const CREATE_TABLE = /\bcreate\s+table\s+(?:if\s+not\s+exists\s+)?([\w".]+)/gi;

const repoRoot = path.join(import.meta.dirname, '..', '..', '..');

export interface SqlFile {
  file: string;
  sql: string;
}

export function repoSqlFiles(): SqlFile[] {
  return execFileSync('git', ['ls-files', '-z', ...SQL_FOLDERS], {
    cwd: repoRoot,
  })
    .toString('utf8')
    .split('\0')
    .filter((file) => file.endsWith('.sql'))
    .map((file) => ({
      file,
      sql: readFileSync(path.join(repoRoot, file), 'utf8'),
    }));
}

// The auto-enable-RLS event trigger in 0001 already covers every new table. This keeps each file explicit too,
// so a table never relies on the trigger alone.
export function rlsProblems(files: SqlFile[]): string[] {
  return files.flatMap(({ file, sql }) => {
    const code = withoutCommentsOrStrings(sql);
    return [...code.matchAll(CREATE_TABLE)]
      .map((match) => qualified(match[1]))
      .filter((table) => !enablesRls(code, table))
      .map(
        (table) =>
          `${file}: creates ${table} without "alter table ${table} enable row level security"`,
      );
  });
}

function enablesRls(code: string, table: string): boolean {
  return [
    ...code.matchAll(
      /\balter\s+table\s+(?:only\s+)?([\w".]+)\s+enable\s+row\s+level\s+security\b/gi,
    ),
  ].some((match) => qualified(match[1]) === table);
}

function qualified(name: string): string {
  const bare = name.replaceAll('"', '').toLowerCase();
  return bare.includes('.') ? bare : `public.${bare}`;
}

// Drops comments and string literals, such as an event trigger's 'CREATE TABLE' tag.
function withoutCommentsOrStrings(sql: string): string {
  return sql
    .replaceAll(/--.*$/gm, '')
    .replaceAll(/\/\*[\s\S]*?\*\//g, '')
    .replaceAll(/'(?:[^']|'')*'/g, "''");
}
