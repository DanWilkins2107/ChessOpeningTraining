import { LoadBoundary } from '../../../../shared/LoadBoundary/LoadBoundary';
import { ProfileSettingsLoadError } from './elements/ProfileSettingsLoadError/ProfileSettingsLoadError';
import { ProfileSettingsLoading } from './elements/ProfileSettingsLoading/ProfileSettingsLoading';
import { SettingToggle } from './elements/SettingToggle/SettingToggle';
import { PROFILE_SETTINGS } from './shared/useProfileSettings/useProfileSettings.constants';
import './ProfileSettings.css';

export function ProfileSettings() {
  return (
    <div className="profile-settings">
      <LoadBoundary
        Loading={ProfileSettingsLoading}
        LoadError={ProfileSettingsLoadError}
      >
        {PROFILE_SETTINGS.map((setting) => (
          <SettingToggle key={setting} setting={setting} />
        ))}
      </LoadBoundary>
    </div>
  );
}
