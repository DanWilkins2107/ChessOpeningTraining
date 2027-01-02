import type { ComponentType, ReactNode } from 'react';
import { BoardSettingsLoadError } from '../BoardSettingsLoadError/BoardSettingsLoadError';
import { ProfileSettingsBoundary } from '../ProfileSettingsBoundary/ProfileSettingsBoundary';
import { BoardSettingsLoader } from './elements/BoardSettingsLoader/BoardSettingsLoader';

type BoardSettingsBoundaryProps = {
  Loading: ComponentType;
  LoadError?: ComponentType;
  children: ReactNode;
};

export function BoardSettingsBoundary({
  Loading,
  LoadError = BoardSettingsLoadError,
  children,
}: BoardSettingsBoundaryProps) {
  return (
    <ProfileSettingsBoundary Loading={Loading} LoadError={LoadError}>
      <BoardSettingsLoader />
      {children}
    </ProfileSettingsBoundary>
  );
}
