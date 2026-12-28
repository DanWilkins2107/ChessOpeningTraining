import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { afterAll, afterEach, beforeAll, onTestFinished } from 'vitest';
import { env } from '../env';
import { supabase } from '../supabase';

export const adminClient = createClient(
  env.VITE_SUPABASE_URL,
  import.meta.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } },
);

type Credentials = { email: string; password: string };

const newCredentials = (
  password: string = crypto.randomUUID(),
): Credentials => ({
  email: `test-${crypto.randomUUID()}@example.test`,
  password,
});

async function createUser(credentials: Credentials, emailConfirmed: boolean) {
  const { data, error } = await adminClient.auth.admin.createUser({
    ...credentials,
    email_confirm: emailConfirmed,
  });
  if (error) throw error;
  return data.user.id;
}

async function removeUser(id: string) {
  const { error } = await adminClient.auth.admin.deleteUser(id);
  if (error && error.code !== 'user_not_found') throw error;
}

const signOut = () => supabase.auth.signOut({ scope: 'local' });

async function signInWith(client: SupabaseClient, credentials: Credentials) {
  const { error } = await client.auth.signInWithPassword(credentials);
  if (error) throw error;
}

const signInAs = (credentials: Credentials) => () =>
  signInWith(supabase, credentials);

const signedInClientAs = (credentials: Credentials) =>
  async function signedInClient() {
    const client = createClient(
      env.VITE_SUPABASE_URL,
      env.VITE_SUPABASE_ANON_KEY,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    await signInWith(client, credentials);
    return client;
  };

type TestUserOptions = { emailConfirmed?: boolean; password?: string };

export function registerTestUser({
  emailConfirmed = true,
  password,
}: TestUserOptions = {}) {
  const credentials = newCredentials(password);
  const user = { id: '' };

  beforeAll(async () => {
    user.id = await createUser(credentials, emailConfirmed);
  });

  afterAll(() => removeUser(user.id));

  afterEach(signOut);

  return {
    user,
    credentials,
    signIn: signInAs(credentials),
    signedInClient: signedInClientAs(credentials),
  };
}

export async function createTestUser({
  emailConfirmed = true,
  password,
}: TestUserOptions = {}) {
  const credentials = newCredentials(password);
  const user = { id: await createUser(credentials, emailConfirmed) };

  onTestFinished(async () => {
    await signOut();
    await removeUser(user.id);
  });

  return {
    user,
    credentials,
    signIn: signInAs(credentials),
    signedInClient: signedInClientAs(credentials),
  };
}

export async function userWithEmail(email: string) {
  const { data, error } = await adminClient.auth.admin.generateLink({
    type: 'magiclink',
    email,
  });
  if (error) throw error;
  return data.user;
}

export function registerSignUpEmail() {
  const email = `test-${crypto.randomUUID()}@example.test`;

  afterAll(async () => {
    const { id } = await userWithEmail(email);
    const deleted = await adminClient.auth.admin.deleteUser(id);
    if (deleted.error) throw deleted.error;
  });

  return email;
}
