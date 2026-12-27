import type { ComponentProps } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BoardLoading } from '../../shared/BoardLoading/BoardLoading';
import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { profileSettingsQuery } from '../../shared/profileSettingsQuery/profileSettingsQuery';
import { DEFAULT_PROFILE_SETTINGS } from '../../shared/profileSettingsQuery/profileSettingsQuery.constants';
import { useAuthenticatedUser } from '../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { LoadedBoard } from './elements/LoadedBoard/LoadedBoard';

type BoardProps = Omit<
  ComponentProps<typeof LoadedBoard>,
  'animatePieces' | 'showMoveHints'
>;

export function Board({ position, orientation, onMove, children }: BoardProps) {
  // Defaults until the settings load, or if they can't, so they never hold up
  // the board.
  const { data: settings = DEFAULT_PROFILE_SETTINGS } = useQuery(
    profileSettingsQuery(useAuthenticatedUser().id),
  );

  return (
    <LoadBoundary Loading={BoardLoading} LoadError={BoardLoading}>
      <LoadedBoard
        position={position}
        orientation={orientation}
        animatePieces={settings.animate_pieces}
        showMoveHints={settings.show_move_hints}
        onMove={onMove}
      >
        {children}
      </LoadedBoard>
    </LoadBoundary>
  );
}
