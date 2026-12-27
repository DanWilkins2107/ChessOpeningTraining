import { useQuery } from '@tanstack/react-query';
import { profileSettingsQuery } from '../profileSettingsQuery/profileSettingsQuery';
import { DEFAULT_PROFILE_SETTINGS } from '../profileSettingsQuery/profileSettingsQuery.constants';
import { useAuthenticatedUser } from '../useAuthenticatedUser/useAuthenticatedUser';

export function useBoardSettings() {
  // Defaults until the settings load, or if they can't, so they never hold up
  // the board.
  const { data: settings = DEFAULT_PROFILE_SETTINGS } = useQuery(
    profileSettingsQuery(useAuthenticatedUser().id),
  );
  return {
    animatePieces: settings.animate_pieces,
    showMoveHints: settings.show_move_hints,
  };
}
