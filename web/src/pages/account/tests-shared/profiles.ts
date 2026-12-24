import { QueryClientProvider } from '@tanstack/react-query';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { authUserQuery } from '../../../shared/authUserQuery/authUserQuery';
import { buildUser } from '../../../tests-shared/buildUser';
import { createQueryClient } from '../../../elements/createQueryClient/createQueryClient';
import type { UseProfileSettings } from '../elements/ProfileSettings/shared/useProfileSettings/useProfileSettings';
import {
  PROFILE_SETTINGS_QUERY_KEY,
  type ProfileSetting,
} from '../elements/ProfileSettings/shared/useProfileSettings/useProfileSettings.constants';
import type { registerTestUser } from '../../../tests-shared/testUser';

export const isProfilesRequest = (input: RequestInfo | URL) =>
  String(input).includes('/rest/v1/profiles');

export async function turnOffSettingFor(
  user: ReturnType<typeof registerTestUser>,
  setting: ProfileSetting,
) {
  const client = await user.signedInClient();
  const row: Partial<UseProfileSettings> = { [setting]: false };
  const { error } = await client.from('profiles').upsert(row);
  if (error) throw error;
}

export function withLoadedSettings(
  ui: ReactNode,
  settings: UseProfileSettings,
) {
  const client = createQueryClient();
  client.setQueryData(authUserQuery.queryKey, buildUser());
  client.setQueryData([PROFILE_SETTINGS_QUERY_KEY, 'user'], settings);
  return createElement(QueryClientProvider, { client }, ui);
}
