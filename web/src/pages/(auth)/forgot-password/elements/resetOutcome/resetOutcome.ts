import type { AuthError } from '@supabase/supabase-js';

export type ResetOutcome = 'sent' | 'failed';

export function resetOutcome(error: AuthError | null): ResetOutcome {
  return error === null || error.code === 'over_email_send_rate_limit'
    ? 'sent'
    : 'failed';
}
