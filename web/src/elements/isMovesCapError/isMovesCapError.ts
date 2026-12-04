// fallow-ignore-file unused-file -- 357a3b13 2027-01-29 landed ahead of the cap error message (ba599ba8), its first consumer.
import type { PostgrestError } from '@supabase/supabase-js';
import { CHECK_VIOLATION } from '../../shared/postgresErrorCodes/postgresErrorCodes.constants';

// The database refuses moves over the ply, line or size cap with a
// check_violation, and its message says which cap.
export const isMovesCapError = ({ code }: PostgrestError) =>
  code === CHECK_VIOLATION;
