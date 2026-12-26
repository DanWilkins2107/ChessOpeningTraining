import type { PostgrestError } from '@supabase/supabase-js';
import { CHECK_VIOLATION } from '../../../../../../../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';

export const isMovesCapError = ({ code }: PostgrestError) =>
  code === CHECK_VIOLATION;
