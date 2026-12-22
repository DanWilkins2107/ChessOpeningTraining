import { createClient } from '@supabase/supabase-js';
import type { Database as Generated } from '../../supabase/database.types';
import { env } from './env';

type Tables = Generated['public']['Tables'];

// An insert trigger appends each new row at the end of its siblings, so
// inserts may leave position out. The generator can't see that.
type PositionedTable<Name extends 'folders' | 'move_trees'> = Omit<
  Tables[Name],
  'Insert'
> & {
  Insert: Omit<Tables[Name]['Insert'], 'position'> & { position?: number };
};

type Database = Omit<Generated, 'public'> & {
  public: Omit<Generated['public'], 'Tables'> & {
    Tables: Omit<Tables, 'folders' | 'move_trees'> & {
      folders: PositionedTable<'folders'>;
      move_trees: PositionedTable<'move_trees'>;
    };
  };
};

export const supabase = createClient<Database>(
  env.VITE_SUPABASE_URL,
  env.VITE_SUPABASE_ANON_KEY,
);
