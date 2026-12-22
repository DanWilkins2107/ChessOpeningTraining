import { describe, expect, it } from 'vitest';
import { rlsProblems } from './rlsGate';

const file = (sql: string) => [{ file: 'supabase/schemas/tables/a.sql', sql }];

describe('rlsProblems', () => {
  it('accepts a table that enables row level security', () => {
    expect(
      rlsProblems(
        file(`create table public.a (id int);
alter table public.a enable row level security;`),
      ),
    ).toEqual([]);
  });

  it('matches quoted and unqualified names to the same table', () => {
    expect(
      rlsProblems(
        file(`CREATE TABLE "public"."a" (id int);
ALTER TABLE ONLY a ENABLE ROW LEVEL SECURITY;`),
      ),
    ).toEqual([]);
  });

  it('rejects a table that never enables row level security', () => {
    expect(rlsProblems(file('create table public.a (id int);'))).toEqual([
      'supabase/schemas/tables/a.sql: creates public.a without "alter table public.a enable row level security"',
    ]);
  });

  it('rejects a table when only another table enables it', () => {
    expect(
      rlsProblems(
        file(`create table if not exists public.a (id int);
create table public.b (id int);
alter table public.b enable row level security;`),
      ),
    ).toEqual([
      'supabase/schemas/tables/a.sql: creates public.a without "alter table public.a enable row level security"',
    ]);
  });

  it('ignores an enable that is commented out', () => {
    expect(
      rlsProblems(
        file(`create table public.a (id int);
-- alter table public.a enable row level security;`),
      ),
    ).toEqual([
      'supabase/schemas/tables/a.sql: creates public.a without "alter table public.a enable row level security"',
    ]);
  });

  it('ignores a create table that is commented out', () => {
    expect(rlsProblems(file('/* create table public.a (id int); */'))).toEqual(
      [],
    );
  });

  it('ignores create table inside a string', () => {
    expect(
      rlsProblems(
        file(
          "create event trigger t on ddl_command_end when tag in ('CREATE TABLE AS');",
        ),
      ),
    ).toEqual([]);
  });
});
