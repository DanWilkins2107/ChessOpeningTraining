import type { PostgrestMaybeSingleResponse } from '@supabase/supabase-js';
import { supabase } from '../../../../supabase';
import {
  DEFAULT_PROFILE_SETTINGS,
  type ProfileSettingValues,
} from '../../profileSettingsQuery.constants';

export async function fetchProfileSettings() {
  const { data, error }: PostgrestMaybeSingleResponse<ProfileSettingValues> =
    await supabase
      .from('profiles')
      .select('animate_pieces, show_move_hints')
      .maybeSingle();
  if (error) throw error;
  return data ?? DEFAULT_PROFILE_SETTINGS;
}
