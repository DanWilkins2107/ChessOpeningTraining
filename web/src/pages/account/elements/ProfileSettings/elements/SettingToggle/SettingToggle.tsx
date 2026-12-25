import { Suspense } from 'react';
import { SettingRow } from './elements/SettingRow/SettingRow';
import { SettingSwitch } from './elements/SettingSwitch/SettingSwitch';
import { SettingSwitchLoading } from './elements/SettingSwitchLoading/SettingSwitchLoading';
import type { ProfileSetting } from '../../shared/useProfileSettings/useProfileSettings.constants';
import { useSaveProfileSetting } from './elements/useSaveProfileSetting/useSaveProfileSetting';
import './SettingToggle.css';

type SettingToggleProps = { setting: ProfileSetting };

export function SettingToggle({ setting }: SettingToggleProps) {
  const { chosen, choose, outcome } = useSaveProfileSetting(setting);

  return (
    <SettingRow setting={setting}>
      {outcome === 'failed' && (
        <span role="alert" className="setting-note setting-note-failed">
          Not saved
        </span>
      )}
      {outcome === 'saved' && (
        <span role="status" className="setting-note setting-note-saved">
          ✓ Saved
        </span>
      )}
      <Suspense fallback={<SettingSwitchLoading />}>
        <SettingSwitch setting={setting} chosen={chosen} choose={choose} />
      </Suspense>
    </SettingRow>
  );
}
