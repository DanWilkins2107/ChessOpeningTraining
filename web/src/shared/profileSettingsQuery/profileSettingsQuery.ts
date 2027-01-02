import { queryOptions } from '@tanstack/react-query';
import { fetchProfileSettings } from './elements/fetchProfileSettings/fetchProfileSettings';
import { PROFILE_SETTINGS_QUERY_KEY } from './profileSettingsQuery.constants';

export const profileSettingsQuery = (userId: string) =>
  queryOptions({
    queryKey: [PROFILE_SETTINGS_QUERY_KEY, userId],
    queryFn: fetchProfileSettings,
  });
