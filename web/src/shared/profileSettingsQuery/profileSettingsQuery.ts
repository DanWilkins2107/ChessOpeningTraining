import { queryOptions } from '@tanstack/react-query';
import { fetchSettings } from './elements/fetchSettings/fetchSettings';
import { PROFILE_SETTINGS_QUERY_KEY } from './profileSettingsQuery.constants';

export const profileSettingsQuery = (userId: string) =>
  queryOptions({
    queryKey: [PROFILE_SETTINGS_QUERY_KEY, userId],
    queryFn: fetchSettings,
  });
