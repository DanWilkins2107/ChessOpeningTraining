import { SettingRow } from '../../shared/SettingRow/SettingRow';
import { SettingSwitchLoading } from '../../shared/SettingSwitchLoading/SettingSwitchLoading';
import { PROFILE_SETTINGS } from '../../shared/useProfileSettings/useProfileSettings.constants';

export function ProfileSettingsLoading() {
  return PROFILE_SETTINGS.map((setting) => (
    <SettingRow key={setting} setting={setting}>
      <SettingSwitchLoading />
    </SettingRow>
  ));
}
