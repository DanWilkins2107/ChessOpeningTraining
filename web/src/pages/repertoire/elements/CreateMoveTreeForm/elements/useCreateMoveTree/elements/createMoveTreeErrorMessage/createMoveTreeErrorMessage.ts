// fallow-ignore-file unused-file -- 488521b4 2027-01-29 landed ahead of the create move tree form (ab21e123), its first consumer.
import type { PostgrestError } from '@supabase/supabase-js';
import { CHECK_VIOLATION } from '../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';

export function createMoveTreeErrorMessage({ code }: PostgrestError): string {
  return code === CHECK_VIOLATION
    ? 'You can have at most 500 move trees'
    : "Couldn't create your move tree, try again";
}
