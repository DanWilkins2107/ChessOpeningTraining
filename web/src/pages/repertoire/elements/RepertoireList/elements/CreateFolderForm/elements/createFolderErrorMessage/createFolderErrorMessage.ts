import type { PostgrestError } from '@supabase/supabase-js';
import { CHECK_VIOLATION } from '../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';

export function createFolderErrorMessage({ code }: PostgrestError): string {
  return code === CHECK_VIOLATION
    ? 'You can have at most 100 folders'
    : "Couldn't create your folder, try again";
}
