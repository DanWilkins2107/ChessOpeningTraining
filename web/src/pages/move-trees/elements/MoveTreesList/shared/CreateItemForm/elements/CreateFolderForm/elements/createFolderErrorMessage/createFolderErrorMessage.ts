import type { PostgrestError } from '@supabase/supabase-js';
import { CHECK_VIOLATION } from '../../../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';

export function createFolderErrorMessage({
  code,
  message,
}: PostgrestError): string {
  if (code !== CHECK_VIOLATION) return "Couldn't create your folder, try again";
  // Both limits raise the same code, so only the message tells them apart.
  return message.includes('nested')
    ? 'Folders can be nested at most 10 deep'
    : 'You can have at most 100 folders';
}
