import type { ReactNode } from 'react';
import {
  PROFILE_SETTING_LABELS,
  type ProfileSetting,
} from '../../../../../../../../shared/profileSettingsQuery/profileSettingsQuery.constants';
import './SettingRow.css';

type SettingRowProps = { setting: ProfileSetting; children?: ReactNode };

export function SettingRow({ setting, children }: SettingRowProps) {
  return (
    <div className="setting-row">
      <label htmlFor={setting} className="setting-row-label">
        {PROFILE_SETTING_LABELS[setting]}
      </label>
      {children}
    </div>
  );
}
