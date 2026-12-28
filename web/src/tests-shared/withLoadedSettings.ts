import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { authUserQuery } from '../shared/authUserQuery/authUserQuery';
import { profileSettingsQuery } from '../shared/profileSettingsQuery/profileSettingsQuery';
import {
  DEFAULT_PROFILE_SETTINGS,
  type ProfileSettingValues,
} from '../shared/profileSettingsQuery/profileSettingsQuery.constants';
import { buildUser } from './buildUser';

export function withLoadedSettings(
  ui: ReactNode,
  settings: ProfileSettingValues = DEFAULT_PROFILE_SETTINGS,
) {
  // Not createQueryClient, which signs the user out once auth settles.
  const client = new QueryClient({
    defaultOptions: { queries: { staleTime: Infinity, retry: false } },
  });
  const user = buildUser();
  client.setQueryData(authUserQuery.queryKey, user);
  client.setQueryData(profileSettingsQuery(user.id).queryKey, settings);
  return createElement(QueryClientProvider, { client }, ui);
}
