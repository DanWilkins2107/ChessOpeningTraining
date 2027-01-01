import { Suspense } from 'react';
import { SettingNote } from './elements/SettingNote/SettingNote';
import { SettingRow } from '../../shared/SettingRow/SettingRow';
import { SettingSwitch } from './elements/SettingSwitch/SettingSwitch';
import { SettingSwitchLoading } from '../../shared/SettingSwitchLoading/SettingSwitchLoading';
import type { ProfileSetting } from '../../../../../../shared/profileSettingsQuery/profileSettingsQuery.constants';
import { useSaveProfileSetting } from './elements/useSaveProfileSetting/useSaveProfileSetting';

type SettingToggleProps = { setting: ProfileSetting };

export function SettingToggle({ setting }: SettingToggleProps) {
  const { chosen, choose, outcome } = useSaveProfileSetting(setting);

  return (
    <SettingRow setting={setting}>
      {outcome && <SettingNote outcome={outcome} />}
      <Suspense fallback={<SettingSwitchLoading />}>
        <SettingSwitch setting={setting} chosen={chosen} choose={choose} />
      </Suspense>
    </SettingRow>
  );
}
