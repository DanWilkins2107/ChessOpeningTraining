import { env } from 'node:process';
import postgres, { type TransactionSql } from 'postgres';
import { afterAll, describe, expect, it } from 'vitest';
import { PERMISSION_DENIED } from '../../../supabase/tests/tests-shared/pgErrorCodes';
import {
  anonClient,
  signedInUser,
} from '../../../supabase/tests/tests-shared/testUsers';

const marketingDb = postgres(env.SUPABASE_DB_URL!);

afterAll(() => marketingDb.end());

const ROLLBACK = new Error('rollback');

// Nothing a test creates outlives it.
async function rolledBack(steps: (tx: TransactionSql) => Promise<void>) {
  await marketingDb
    .begin(async (tx) => {
      await steps(tx);
      throw ROLLBACK;
    })
    .catch((error) => {
      if (error !== ROLLBACK) throw error;
    });
}

const visitorEmail = () => `test-${crypto.randomUUID()}@example.test`;

const accountsFor = (email: string) =>
  marketingDb`select id from auth.users where email = ${email}`;

describe('accounts', () => {
  it('lets an account added by an admin sign in', async () => {
    // Given an account an admin added, when it signs in
    const { id, client } = await signedInUser();

    // Then it has a session
    const { data } = await client.auth.getUser();
    expect(data.user?.id).toBe(id);
  });

  it('refuses a password sign-up', async () => {
    // Given a visitor with no account
    const email = visitorEmail();

    // When they sign up
    const { error } = await anonClient().auth.signUp({
      email,
      password: `Aa1!${crypto.randomUUID()}`,
    });

    // Then it is refused, and no account exists
    expect(error?.code).toBe('signup_disabled');
    expect(await accountsFor(email)).toHaveLength(0);
  });

  it('refuses a sign-up by emailed link', async () => {
    // Given a visitor with no account
    const email = visitorEmail();

    // When they ask for a sign-in link
    const { error } = await anonClient().auth.signInWithOtp({ email });

    // Then it is refused, and no account exists
    expect(error?.code).toBe('signup_disabled');
    expect(await accountsFor(email)).toHaveLength(0);
  });

  it('refuses an anonymous sign-in', async () => {
    // When a visitor signs in anonymously
    const { data, error } = await anonClient().auth.signInAnonymously();

    // Then it is refused
    expect(error).not.toBeNull();
    expect(data.user).toBeNull();
  });
});

describe.each(['anon', 'authenticated'])('new objects, for %s', (role) => {
  it.each([
    ['reading a table', 'select * from public.probe'],
    ['adding to a table', 'insert into public.probe default values'],
    ['changing a table', 'update public.probe set id = 2'],
    ['deleting from a table', 'delete from public.probe'],
    ['emptying a table', 'truncate public.probe'],
    ['using a sequence', "select nextval('public.probe_sequence')"],
    ['calling a function', 'select public.probe_function()'],
  ])('refuses %s', (_, statement) =>
    rolledBack(async (tx) => {
      // Given a new table, sequence and function with no access rules
      await tx`create table public.probe (id int default 1)`;
      await tx`create sequence public.probe_sequence`;
      await tx`create function public.probe_function() returns int language sql as 'select 1'`;

      // When the role runs the statement
      await tx`set local role ${tx(role)}`;
      const attempt = tx.savepoint((nested) => nested.unsafe(statement));

      // Then it is refused
      await expect(attempt).rejects.toMatchObject({ code: PERMISSION_DENIED });
    }),
  );

  it('hides rows until a policy allows them, even with a grant', () =>
    rolledBack(async (tx) => {
      // Given a table with a row, granted to the role but with no policy
      await tx`create table public.probe as select 1 as id`;
      await tx`grant select on public.probe to ${tx(role)}`;

      // When the role reads it
      await tx`set local role ${tx(role)}`;
      const rows = await tx`select * from public.probe`;

      // Then it sees nothing
      expect(rows).toHaveLength(0);
    }));
});
