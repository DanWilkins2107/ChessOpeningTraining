import type { PostgrestError } from '@supabase/supabase-js';
import { CHECK_VIOLATION } from '../../../../../../../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';

export function createMoveTreeErrorMessage({ code }: PostgrestError): string {
  return code === CHECK_VIOLATION
    ? 'You can have at most 500 move trees'
    : "Couldn't create your move tree, try again";
}
