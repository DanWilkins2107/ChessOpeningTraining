import { Suspense } from 'react';
import { ErrorMessage } from '../../../../../../shared/ErrorMessage/ErrorMessage';
import { SuccessMessage } from '../../../../../../shared/SuccessMessage/SuccessMessage';
import { SettingRow } from './elements/SettingRow/SettingRow';
import { SettingSwitch } from './elements/SettingSwitch/SettingSwitch';
import { SettingSwitchLoading } from './elements/SettingSwitchLoading/SettingSwitchLoading';
import type { ProfileSetting } from '../../shared/useProfileSettings/useProfileSettings.constants';
import { useSaveProfileSetting } from './elements/useSaveProfileSetting/useSaveProfileSetting';

type SettingToggleProps = { setting: ProfileSetting };

export function SettingToggle({ setting }: SettingToggleProps) {
  const { chosen, choose, outcome } = useSaveProfileSetting(setting);

  return (
    <>
      <SettingRow setting={setting}>
        <Suspense fallback={<SettingSwitchLoading />}>
          <SettingSwitch setting={setting} chosen={chosen} choose={choose} />
        </Suspense>
      </SettingRow>
      {outcome === 'failed' && (
        <ErrorMessage>Couldn't save your setting, try again</ErrorMessage>
      )}
      {outcome === 'saved' && <SuccessMessage>Saved</SuccessMessage>}
    </>
  );
}
