import type { PostgrestMaybeSingleResponse } from '@supabase/supabase-js';
import { queryOptions } from '@tanstack/react-query';
import { supabase } from '../../supabase';
import {
  DEFAULT_PROFILE_SETTINGS,
  PROFILE_SETTINGS_QUERY_KEY,
  type ProfileSettingValues,
} from './profileSettingsQuery.constants';

async function fetchSettings() {
  const { data, error }: PostgrestMaybeSingleResponse<ProfileSettingValues> =
    await supabase
      .from('profiles')
      .select('animate_pieces, show_move_hints')
      .maybeSingle();
  if (error) throw error;
  return data ?? DEFAULT_PROFILE_SETTINGS;
}

export const profileSettingsQuery = (userId: string) =>
  queryOptions({
    queryKey: [PROFILE_SETTINGS_QUERY_KEY, userId],
    queryFn: fetchSettings,
  });
