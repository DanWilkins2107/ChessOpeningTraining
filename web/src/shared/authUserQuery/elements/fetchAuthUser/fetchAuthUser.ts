import { supabase } from '../../../../supabase';

export const fetchAuthUser = async () =>
  (await supabase.auth.getSession()).data.session?.user ?? null;
