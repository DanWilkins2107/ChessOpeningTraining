import type { PostgrestError } from '@supabase/supabase-js';
import { CHECK_VIOLATION } from '../../../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';

export function createFolderErrorMessage({
  code,
  message,
}: PostgrestError): string {
  if (code !== CHECK_VIOLATION) return "Couldn't create your folder, try again";
  // Keep in sync with supabase/schemas/functions/validate_folder_nesting.sql
  return message.includes('nested')
    ? 'Folders can be nested at most 10 deep'
    : 'You can have at most 100 folders';
}
