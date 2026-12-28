import { ProfileSettingsBoundary } from '../../../../shared/ProfileSettingsBoundary/ProfileSettingsBoundary';
import { ProfileSettingsLoadError } from './elements/ProfileSettingsLoadError/ProfileSettingsLoadError';
import { ProfileSettingsLoading } from './elements/ProfileSettingsLoading/ProfileSettingsLoading';
import { SettingToggle } from './elements/SettingToggle/SettingToggle';
import { PROFILE_SETTINGS } from '../../../../shared/profileSettingsQuery/profileSettingsQuery.constants';
import './ProfileSettings.css';

export function ProfileSettings() {
  return (
    <div className="profile-settings">
      <ProfileSettingsBoundary
        Loading={ProfileSettingsLoading}
        LoadError={ProfileSettingsLoadError}
      >
        {PROFILE_SETTINGS.map((setting) => (
          <SettingToggle key={setting} setting={setting} />
        ))}
      </ProfileSettingsBoundary>
    </div>
  );
}
