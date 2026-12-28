import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../../../../../supabase';
import {
  PROFILE_SETTINGS_QUERY_KEY,
  type ProfileSetting,
  type ProfileSettingValues,
} from '../../../../../../../../../../shared/profileSettingsQuery/profileSettingsQuery.constants';

export function useUpdateProfileSetting(setting: ProfileSetting) {
  const userId = useAuthenticatedUser().id;
  const queryClient = useQueryClient();
  const { mutateAsync } = useMutation({
    mutationFn: async (value: boolean) => {
      const row: Partial<ProfileSettingValues> = { [setting]: value };
      const { error } = await supabase.from('profiles').upsert(row);
      if (error) throw error;
    },
    onSuccess: (_, value) =>
      queryClient.setQueryData<ProfileSettingValues>(
        [PROFILE_SETTINGS_QUERY_KEY, userId],
        (settings) => settings && { ...settings, [setting]: value },
      ),
  });

  return mutateAsync;
}
