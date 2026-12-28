import { useSuspenseQuery } from '@tanstack/react-query';
import { profileSettingsQuery } from '../profileSettingsQuery/profileSettingsQuery';
import { useAuthenticatedUser } from '../useAuthenticatedUser/useAuthenticatedUser';

export function useBoardSettings() {
  const { data: settings } = useSuspenseQuery(
    profileSettingsQuery(useAuthenticatedUser().id),
  );
  return {
    animatePieces: settings.animate_pieces,
    showMoveHints: settings.show_move_hints,
  };
}
