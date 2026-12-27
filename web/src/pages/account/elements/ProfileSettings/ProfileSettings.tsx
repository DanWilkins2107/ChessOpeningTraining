import { QueryErrorResetBoundary } from '@tanstack/react-query';
import { LoadBoundary } from '../../../../shared/LoadBoundary/LoadBoundary';
import { ProfileSettingsLoadError } from './elements/ProfileSettingsLoadError/ProfileSettingsLoadError';
import { SettingToggle } from './elements/SettingToggle/SettingToggle';
import { PROFILE_SETTINGS } from '../../../../shared/profileSettingsQuery/profileSettingsQuery.constants';
import './ProfileSettings.css';

export function ProfileSettings() {
  return (
    <div className="profile-settings">
      <QueryErrorResetBoundary>
        {({ reset }) => {
          // Boards share this query, so without a reset a failure there would
          // show here without trying again.
          reset();
          return (
            <LoadBoundary Loading={null} LoadError={ProfileSettingsLoadError}>
              {PROFILE_SETTINGS.map((setting) => (
                <SettingToggle key={setting} setting={setting} />
              ))}
            </LoadBoundary>
          );
        }}
      </QueryErrorResetBoundary>
    </div>
  );
}
