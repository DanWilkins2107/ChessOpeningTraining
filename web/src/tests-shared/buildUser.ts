import type { User } from '@supabase/supabase-js';

export const buildUser = (overrides: Partial<User> = {}): User => ({
  id: 'user',
  aud: 'authenticated',
  app_metadata: {},
  user_metadata: {},
  created_at: '2026-01-01T00:00:00Z',
  ...overrides,
});
