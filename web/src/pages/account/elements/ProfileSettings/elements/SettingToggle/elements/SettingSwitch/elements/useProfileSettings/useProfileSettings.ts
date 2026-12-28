import { useSuspenseQuery } from '@tanstack/react-query';
import { profileSettingsQuery } from '../../../../../../../../../../shared/profileSettingsQuery/profileSettingsQuery';
import { useAuthenticatedUser } from '../../../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';

export function useProfileSettings() {
  return useSuspenseQuery(profileSettingsQuery(useAuthenticatedUser().id));
}
